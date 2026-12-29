"""Build DESIGN.md, the chapters in guide/, the skill for agents in skills/design/ and the release files in dist/ from tokens/, docs/ and src/ (Python 3.9+).

docs/design.md becomes DESIGN.md, docs/guide/ becomes guide/ and the cards in docs/rules/ become skills/design/rules/. docs/skill.md and the entry become SKILL.md. The Korean edition in docs/ko/
becomes DESIGN.ko.md and guide/ko/. It is compared with the English one, section by section, so neither falls behind unnoticed. The rules are
measured, because an agent loses what does not fit into one output of a tool, and reported when the chapter they come from changes.

tokens/ follows the Design Tokens Community Group format, 2025.10: https://www.designtokens.org/tr/2025.10/
DESIGN.md follows version alpha of https://github.com/google-labs-code/design.md
The rules of both that matter here are checked before anything is written.
"""
import argparse
import gzip
import hashlib
import io
import json
import math
import posixpath
import re
import tarfile
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
parser.add_argument("--check", action="store_true", help="write nothing, and fail when a generated file, the Korean edition or a rules file is out of date")
parser.add_argument("--translated", nargs="*", metavar="file", help="note that the Korean of these English files, or of all, now says what the English says")
parser.add_argument("--ruled", nargs="*", metavar="file", help="note that these cards in docs/rules/, or all, now say what their chapters say")
asked = parser.parse_args()
check = asked.check
if check and (asked.translated is not None or asked.ruled is not None):
    parser.error("--check cannot record reviews")
ours = "io.github.taeyoon0137.design"  # holds what the token format has no place for, under $extensions


def stop(message):
    raise SystemExit(message)


# ---------- Read the tokens ----------


def number(value, low=-math.inf, high=math.inf):
    return type(value) in (int, float) and low <= value <= high


def rgb(color):
    return list(bytes.fromhex(color["hex"][1:]))


def group(tokens, name):
    return {path[len(name) + 1:]: token for path, token in tokens.items() if path.startswith(f"{name}.")}


# How each type is written in this project, and the test for it. The format allows more, such as rem and other color spaces.
kinds = {
    "color": ('{"colorSpace": "srgb", "components": [1, 1, 1], "alpha": 0.5, "hex": "#ffffff"}, the same color in components and hex, with an alpha '
              "from 0 to 1 only when it is see-through",
              lambda v: v.keys() - {"alpha"} == {"colorSpace", "components", "hex"} and v["colorSpace"] == "srgb"
              and number(v.get("alpha", 1), 0, 1) and re.fullmatch("#[0-9a-f]{6}", v["hex"]) and all(number(part, 0, 1) for part in v["components"])
              and [round(part * 255) for part in v["components"]] == rgb(v)),
    "dimension": ('{"value": 16, "unit": "px"}',
                  lambda v: v.keys() == {"value", "unit"} and v["unit"] == "px" and number(v["value"], 0)),
    "duration": ('{"value": 200, "unit": "ms"}',
                 lambda v: v.keys() == {"value", "unit"} and v["unit"] == "ms" and number(v["value"], 0)),
    "fontFamily": ('["system-ui", "sans-serif"]', lambda v: type(v) is list and v and all(type(name) is str for name in v)),
    "fontWeight": ("a number from 1 to 1000", lambda v: number(v, 1, 1000)),
    "number": ("a number", number),
    "cubicBezier": ("[x1, y1, x2, y2] with x1 and x2 from 0 to 1",
                    lambda v: len(v) == 4 and all(map(number, v)) and number(v[0], 0, 1) and number(v[2], 0, 1)),
}
parts = {
    "typography": {"fontFamily": "fontFamily", "fontSize": "dimension", "fontWeight": "fontWeight",
                   "letterSpacing": "dimension", "lineHeight": "number"},
    "transition": {"duration": "duration", "delay": "duration", "timingFunction": "cubicBezier"},
    "shadow": {"color": "color", "offsetX": "dimension", "offsetY": "dimension", "blur": "dimension", "spread": "dimension"},
}
about = {}  # the first $description of every token and group
files = set()


def read(name):
    def once(pairs):
        if len(dict(pairs)) < len(pairs):
            stop(f"tokens/{name} repeats a name in {[key for key, _ in pairs]}")
        return dict(pairs)
    try:
        return json.loads((root / "tokens" / name).read_text(encoding="utf-8"), object_pairs_hook=once)
    except ValueError as error:
        stop(f"tokens/{name}: {error}")


def load(name):
    """Read one file as {"space.1": token}. A token without a type takes the type of the group around it."""
    tokens = {}
    files.add(name)

    def walk(node, path, kind):
        full = ".".join(path)
        where = f"tokens/{name}: {full or 'the file'}"
        if type(node) is not dict:
            stop(f"{where} is neither a token nor a group")
        strange = {key for key in node if key.startswith("$")} - {"$schema", "$type", "$value", "$description", "$extensions"}
        inner = [key for key in node if not key.startswith("$")]
        if strange:
            stop(f"{where}: scripts/build.py does not support {sorted(strange)}")
        if "$description" in node:
            about.setdefault(full, node["$description"])
        kind = node.get("$type", kind)
        if "$value" in node:
            if inner:
                stop(f"{where} has a $value, so it cannot contain {inner}")
            tokens[full] = {"type": kind, "value": node["$value"], **node.get("$extensions", {}).get(ours, {})}
        for key in inner:
            if not re.fullmatch("[a-z0-9]+(-[a-z0-9]+)*", key):
                stop(f"{where}: write the name {key!r} with small letters, digits and hyphens")
            walk(node[key], [*path, key], kind)

    walk(read(name), [], None)
    return tokens


resolver = read("design.resolver.json")
if resolver.get("version") != "2025.10":
    stop("tokens/design.resolver.json: version must be 2025.10")


# ---------- Two palettes of gray ----------

# Each palette has one fixed order. Only the roles change with the theme.
veils = ("shade", "shade-sharp")  # one cover for everything on the screen, so it cannot differ by what lies under it


def painted(parts, alpha):
    return {"colorSpace": "srgb", "components": [round(part / 255, 3) for part in parts], **({"alpha": alpha} if alpha < 1 else {}),
            "hex": "#" + bytes(parts).hex()}


def lean(color):
    """How far red, green and blue of a color stand from its green."""
    return [part - rgb(color)[1] for part in rgb(color)]


def hue(steps, level):
    """What the palette adds to a gray of this lightness, between two steps in proportion. White and black get nothing."""
    known = sorted((rgb(step)[1], lean(step)) for step in steps)
    for (low, one), (high, two) in zip(known, known[1:]):
        if level <= high:
            return [a + (b - a) * (level - low) / (high - low) for a, b in zip(one, two)]


def tinted(name, value, steps, ground=None, laid=None):
    """A gray with the hue of its palette. A see-through one needs its ground, because it has to add what the ground does not have yet: laid, its hue."""
    gray, alpha = rgb(value)[0], value.get("alpha", 1)
    if gray in (0, 255):
        return value  # white and black
    if alpha == 1:
        found = [gray + part for part in hue(steps, gray)]
    else:
        below = rgb(ground)[1]
        lack = [part - (1 - alpha) * there for part, there in zip(hue(steps, below + (gray - below) * alpha), laid)]
        # Where red or blue would pass 0 or 255, a little more of a gray that is a little nearer to the ground looks the same.
        for more in range(round(alpha * 1000), 1000):
            middle = below + (gray - below) * alpha * 1000 / more
            found = [middle + part * 1000 / more for part in lack]
            if min(found) >= 0 and max(found) <= 255:
                alpha = more / 1000
                break
        else:
            stop(f"{name}: the hue in tokens/gray.blue.tokens.json is too strong for this gray")
    return painted([round(part) for part in found], alpha)


def tune(tokens, first, steps):
    """Give every gray its hue, and every see-through gray a form for each ground. first says which token holds the value of another one."""
    free = {name for name in tokens if first[name].startswith("gray.") or name == "color.alert"}
    for name, token in tokens.items():
        value = token["value"]["color"] if token["type"] == "shadow" else token["value"]
        if token["type"] in ("color", "shadow") and name not in free and len(set(rgb(value))) > 1:
            stop(f"{name}: write a gray without a hue, or point to a step of the palette. scripts/build.py adds the hue")
    canvas, surface, floating = (tokens[f"color.{ground}"]["value"] for ground in ("canvas", "surface", "floating"))
    half = [part / 2 for part in lean(surface)]  # a cover on white and on gray is as far from exact on both
    for name, token in tokens.items():
        value = token["value"]
        if token["type"] == "shadow":
            token["value"] = {**value, "color": tinted(name, value["color"], steps, canvas, half)}
        elif token["type"] != "color" or name in free:
            continue
        elif "alpha" not in value:
            token["value"] = tinted(name, value, steps)
        elif name[6:] in veils:
            token["value"] = tinted(name, value, steps, canvas, half)
        else:
            token["value"] = tinted(name, value, steps, canvas, lean(canvas))
            token["on"] = {"surface": tinted(name, value, steps, surface, lean(surface)), "floating": tinted(name, value, steps, floating, lean(floating))}


def resolve(**choice):
    """Merge the files for one context of each modifier, replace every alias with its value and give the grays their hue."""
    tokens = {}
    for step in resolver["resolutionOrder"]:
        _, kind, name = step["$ref"].split("/")
        part = resolver[kind][name]
        for source in part["sources"] if kind == "sets" else part["contexts"][choice.get(name, part["default"])]:
            tokens.update(load(source["$ref"]))
    def follow(value, kind, trail):
        alias = re.fullmatch(r"\{(.+)\}", value) if type(value) is str else None
        if alias:
            name = alias[1]
            if name not in tokens:
                stop(f"{trail[0]} points to {name}, which does not exist")
            if name in trail:
                stop(f"{trail[0]} points back to itself through {name}")
            found, value = follow(tokens[name]["value"], tokens[name]["type"], [*trail, name])
            if kind not in (None, found):
                stop(f"{trail[0]} needs a {kind}, but {name} is a {found}")
            if "opacity" in tokens[trail[-1]]:
                opacity = tokens[trail[-1]]["opacity"]
                if found != "color" or not number(opacity, 0, 1):
                    stop(f"{trail[-1]} needs a color and an opacity from 0 to 1")
                value = {**value, "alpha": opacity}
            return found, value
        if kind in parts:
            if type(value) is not dict or value.keys() != parts[kind].keys():
                stop(f"{trail[0]}: a {kind} has exactly these parts: {', '.join(parts[kind])}")
            return kind, {key: follow(value[key], inner, trail)[1] for key, inner in parts[kind].items()}
        if kind not in kinds:
            stop(f"{trail[0]}: scripts/build.py does not support the $type {kind}")
        form, fits = kinds[kind]
        try:
            good = fits(value)
        except (AttributeError, KeyError, TypeError):
            good = False
        if not good:
            stop(f"{trail[0]}: write a {kind} as {form}")
        return kind, value

    done = {}
    for name, token in tokens.items():
        kind, value = follow(token["value"], token["type"], [name])
        done[name] = {**token, "type": kind, "value": value}
    first = {}
    for name in tokens:
        first[name] = name
        while type(tokens[first[name]]["value"]) is str:
            first[name] = tokens[first[name]]["value"][1:-1]
    steps = group(done, "gray")
    keys = set(range(0, 101, 5))
    if choice.get("gray", resolver["modifiers"]["gray"]["default"]) == "blue":
        keys.update((2, 7, 86, 92))
    levels = [rgb(step["value"])[1] for step in steps.values()]
    if (list(steps) != [f"{n:03}" for n in sorted(keys)] or levels != sorted(set(levels), reverse=True)
            or levels[0] != 255 or levels[-1] != 0 or any("alpha" in step["value"] for step in steps.values())):
        stop("gray: keep each palette in order from 000 white to 100 black, using only its defined steps")
    tune(done, first, [step["value"] for step in steps.values()])
    return {name: token for name, token in done.items() if not name.startswith(("level.", "contrast."))}


base, dark, cursor = resolve(), resolve(theme="dark"), resolve(pointer="cursor")
more, more_dark = resolve(contrast="more"), resolve(contrast="more", theme="dark")
neutral, neutral_dark = resolve(gray="neutral"), resolve(gray="neutral", theme="dark")
neutral_more, neutral_more_dark = resolve(gray="neutral", contrast="more"), resolve(gray="neutral", contrast="more", theme="dark")
sets = {"light": (base, neutral), "dark": (dark, neutral_dark), "light with more contrast": (more, neutral_more), "dark with more contrast": (more_dark, neutral_more_dark)}
reading = resolve(screen="reading")  # the distances of a screen that people read, the same as base without this modifier
for context, tokens in (("dark", dark), ("cursor", cursor), ("more contrast", more), ("reading", reading)):
    if {name: token["type"] for name, token in tokens.items()} != {name: token["type"] for name, token in base.items()}:
        stop(f"{context} must have the same tokens as the default: {sorted(tokens.keys() ^ base.keys()) or 'a type differs'}")
# A literal translucent gray has a form for each ground. Where it is solid, such as with more contrast, every form is that one color. Otherwise the
# areas that ask for their own form would keep the see-through one.
for tokens in (base, dark, cursor, reading, *(tokens for families in sets.values() for tokens in families)):
    for name, token in base.items():
        if "on" in token:
            tokens[name].setdefault("on", {ground: tokens[name]["value"] for ground in token["on"]})
unlisted = {path.name for path in (root / "tokens").glob("*.tokens.json")} - files
if unlisted:
    stop(f"tokens/design.resolver.json does not list {sorted(unlisted)}")


# ---------- Rules of this guide ----------

for name, token in base.items():
    value = token["value"]
    if name.startswith("gray.") and name in neutral:
        for one, other in ((base, neutral), (dark, neutral_dark)):
            if any(lean(other[name]["value"])) or rgb(one[name]["value"])[1] != rgb(other[name]["value"])[1]:
                stop(f"{name}: the neutral palette has no hue, and the green of a step is the same in both palettes")
    if name.startswith("font.size.") and name != f"font.size.{value['value']:g}":
        stop(f"{name}: a size is named after its value, {value['value']:g}")
    if name.startswith("font.line-height.") and not {"percent", "range"} <= token.keys():
        stop(f"{name}: add the percent and its range under $extensions")
    if "percent" in token:
        low, high = token.get("range", (0, 100))
        if round(value * 100, 4) != token["percent"]:
            stop(f"{name}: {token['percent']}% needs the $value {token['percent'] / 100:g}, not {value:g}")
        if not low <= token["percent"] <= high:
            stop(f"{name}: {token['percent']}% is outside {low} to {high}%")
    if name.endswith(".damping") and not 0 < value <= 1:
        stop(f"{name}: a damping is above 0 and at most 1")
    if token["type"] == "typography" and value["letterSpacing"]["value"]:
        stop(f"{name}: letter spacing stays 0, which keeps the spacing of the font")
pairs = [{name.rpartition(".")[0] for name in base if name.endswith(part)} for part in (".response", ".damping")]
if pairs[0] != pairs[1]:
    stop(f"A spring has both a response and a damping: {sorted(pairs[0] ^ pairs[1])}")
# Two corners fit each other if they have one center: the outer one is the inner one plus the space between them.
for pointer, tokens in (("touch", base), ("cursor", cursor)):
    edge = "inset.edge" if "inset.edge" in tokens else "size.inset"
    inset, sm, md, lg = (tokens[name]["value"]["value"] for name in (edge, "radius.sm", "radius.md", "radius.lg"))
    if md != inset:
        stop(f"{pointer}: radius.md is as large as {edge}, so the curve of a group is over where its text starts. It must be {inset:g} px, not {md:g}")
    if lg != sm + inset:
        stop(f"{pointer}: radius.lg is the corner of a button in a sheet plus the space around it, radius.sm + {edge}. It must be {sm + inset:g} px, not {lg:g}")
    small, xs, full = (tokens[name]["value"]["value"] for name in ("size.small", "radius.xs", "radius.full"))
    if not xs < sm or xs > small * 0.3:
        stop(f"{pointer}: radius.xs keeps a small button apart from a filter of the same height, which is fully round. It must be below radius.sm and at most 30% of size.small, {small * 0.3:g} px, not {xs:g}")
    if full < 500:
        stop(f"{pointer}: radius.full must be at least half as large as anything that is fully round, so give it 500 px or more, not {full:g}")


def lying(tokens, role, ground):
    """The form of a color for what it lies on. Between it and the ground can be a fill, which is gray like a surface."""
    token = tokens[f"color.{role}"]
    return token.get("on", {}).get(ground, token["value"])


def over(color, below):
    """What people see when a color lies on another one, as red, green and blue from 0 to 255."""
    alpha = color.get("alpha", 1)
    return [front * alpha + back * (1 - alpha) for front, back in zip(rgb(color), below)]


def contrast(one, two):
    def luminance(seen):
        red, green, blue = (part / 12.92 if part <= 0.04045 else ((part + 0.055) / 1.055) ** 2.4
                            for part in (byte / 255 for byte in seen))
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue
    low, high = sorted((luminance(one), luminance(two)))
    return (high + 0.05) / (low + 0.05)


# What has to be readable or visible on each surface, also with one of these fills between them.
# disabled is missing on purpose, because WCAG exempts what cannot be used.
needs = [(role, least, ground, fill)
         for role, least, fills in (("text", 4.5, ["fill", "chosen"]), ("muted", 4.5, ["fill", "chosen"]), ("alert", 4.5, ["fill"]),
                                    ("control", 3, ["fill", "chosen"]), ("focus", 3, ["fill"]))
         for ground in ("canvas", "surface", "floating") for fill in [None, *fills]] + [("on-action", 4.5, "action", None), ("text", 4.5, "grip", None)]
covers = []  # how far a cover is from the hue of its palette
for theme, families in sets.items():
    lines = [("line", 3, ground, None) for ground in ("canvas", "surface", "floating")] if "more" in theme else []
    for kind, tokens in zip(("blue", "neutral"), families):
        color = {role: token["value"] for role, token in group(tokens, "color").items()}
        for role, least, ground, fill in needs + lines:
            below = over(lying(tokens, fill, ground), rgb(color[ground])) if fill else rgb(color[ground])
            ratio = contrast(over(lying(tokens, role, "surface" if fill else ground), below), below)
            if math.floor(ratio * 10 + 0.5) / 10 < least:
                stop(f"{theme}, {kind}: {role} on {f'{fill} on ' if fill else ''}{ground} has a contrast of {ratio:.4f}:1 and needs {least}:1")
        # Every gray has the hue of its palette, as people see it on every ground, up to one step from rounding.
        steps = [token["value"] for token in group(tokens, "gray").values()]
        shadows = {name: token["value"]["color"] for name, token in group(tokens, "shadow").items()}
        for role in [*color, *shadows]:
            value = color.get(role) or shadows[role]
            if role == "alert" or rgb(value) in ([0] * 3, [255] * 3):
                continue
            # Fixed overlays inherit exact palette channels. Only literal grays adapt to the ground.
            if "alpha" in value and role in color and role not in veils and "on" not in tokens[f"color.{role}"]:
                if rgb(value) not in [rgb(step) for step in steps]:
                    stop(f"{role}: the overlay must use a palette step")
                continue
            for ground in ("canvas", "surface", "floating"):
                seen = [round(part) for part in over(lying(tokens, role, ground) if role in color else value, rgb(color[ground]))]
                off = max(abs(part - seen[1] - step) for part, step in zip(seen, hue(steps, seen[1])))
                if role in veils or role in shadows:
                    covers.append(off)
                elif off > 1.5:
                    stop(f"{theme}, {kind}: {role} on {ground} looks like {seen}, {off:.1f} steps from the hue of its palette")
if max(covers) > 1.5:
    print(f"The shade and the shadows are up to {max(covers):.1f} steps from the other grays, because one cover lies on white and on gray at once")


# ---------- Write the CSS ----------


def variable(name):
    return name if name.startswith("--") else "--design-" + re.sub(r"^color\.", "", name).replace(".", "-")


def paint(color):
    alpha = color.get("alpha", 1)
    return color["hex"] if alpha == 1 else "rgb({} {} {} / {:g}%)".format(*rgb(color), alpha * 100)


def cast(shadow):
    # The spread is left out when it is 0, because drop-shadow() has no place for it.
    lengths = [f"{shadow[part]['value']:g}px" for part in ("offsetX", "offsetY", "blur", "spread") if part != "spread" or shadow[part]["value"]]
    return " ".join([*lengths, paint(shadow["color"])])


def fonts(names):
    return ", ".join(name if re.fullmatch(r"[\w-]+", name) else f'"{name}"' for name in names)


def curve(points):
    names = {(0, 0, 1, 1): "linear", (0.25, 0.1, 0.25, 1): "ease", (0.42, 0, 1, 1): "ease-in",
             (0, 0, 0.58, 1): "ease-out", (0.42, 0, 0.58, 1): "ease-in-out"}
    return names.get(tuple(points)) or f"cubic-bezier({', '.join(f'{point:g}' for point in points)})"


def spring(response, damping):
    """A spring as a CSS time and curve: one point per frame at 60 Hz, until it stays within 0.2% of its end."""
    speed = 2 * math.pi / response
    wave = speed * math.sqrt(1 - damping ** 2)

    def left(time):
        swing = math.sin(wave * time) / wave if wave else time
        return math.exp(-damping * speed * time) * (math.cos(wave * time) + damping * speed * swing)

    length = next((end for end in range(50, 3000, 50) if all(abs(left(time)) < 0.002 for time in range(end, end + 500))), None)
    if not length:
        stop(f"A spring with response {response:g} ms and damping {damping:g} takes too long to rest")
    frames = round(length * 60 / 1000)
    points = [1 - left(length * frame / frames) for frame in range(frames)] + [1]
    return f"{length}ms linear({', '.join(f'{round(point, 3):g}' for point in points)})"


def declare(tokens):
    """CSS variables by token name. Text sizes, line heights and letter spacing stay inside the text roles."""
    found = {}
    for name, token in tokens.items():
        kind, value = token["type"], token["value"]
        if name.startswith(("font.size.", "font.line-height.", "font.letter-spacing", "type-size.")) or name.endswith(".damping"):
            continue
        if name.endswith(".response"):
            name = name[:-len(".response")]
            found[name] = spring(value["value"], tokens[f"{name}.damping"]["value"])
        elif kind == "color":
            found[name] = f"var({variable(components[name])})" if name in components else paint(value)
            found.update({f"{name}-on-{ground}": paint(form) for ground, form in token.get("on", {}).items()})
        elif kind == "shadow":
            found[name] = cast(value)
        elif name == "measure":
            found[name] = f"{value:g}em"
        elif name == "size.symbol":
            found[name] = f"{value['value'] / 16:g}rem"  # a symbol stands beside words and grows with them
        elif kind == "dimension":
            found[name] = f"{value['value']:g}px"
        elif kind == "fontFamily":
            found[name] = fonts(value)
        elif kind == "typography":
            found[name] = f"{value['fontWeight']:g} {value['fontSize']['value'] / 16:g}rem/{value['lineHeight']:g} var(--design-font-family)"
        elif kind == "transition":
            wait = f" {value['delay']['value']:g}ms" if value["delay"]["value"] else ""
            found[name] = f"{value['duration']['value']:g}ms {curve(value['timingFunction'])}{wait}"
        else:
            found[name] = f"{value:g}"
    return found


def block(selector, values, query=""):
    lines = [f"{selector} {{", *(f"  {variable(name)}: {value};" for name, value in values.items()), "}"]
    return "\n".join([f"@media {query} {{", *(f"  {line}" for line in lines), "}"] if query else lines)


def colors(light, dark, query="", gray=""):
    """The theme of the system on the page, and a fixed theme on any element. Another gray is chosen once, on the root, for all of them."""
    if gray:
        root = f':root[data-design-gray="{gray}"]'
        return [
            block(f'{root}, {root} [data-design-theme="light"]', light, query),
            block(f'{root}:not([data-design-theme="light"])', dark, "(prefers-color-scheme: dark)" + (f" and {query}" if query else "")),
            block(f'{root}[data-design-theme="dark"], {root} [data-design-theme="dark"]', dark, query),
        ]
    return [
        block(':root, [data-design-theme="light"]', light, query),
        block(':root:not([data-design-theme="light"])', dark, "(prefers-color-scheme: dark)" + (f" and {query}" if query else "")),
        block('[data-design-theme="dark"]', dark, query),
    ]


def themed(values):
    """What differs between the themes: colors and shadows."""
    return {name: value for name, value in values.items() if name.startswith(("color.", "component.", "gray.", "shadow."))}


def changed(tokens, before):
    values = declare(tokens)
    if values.keys() != before.keys():
        stop(f"Every theme, palette and contrast needs the same variables, or some places keep the color of another one: {sorted(values.keys() ^ before.keys())}")
    return {name: value for name, value in values.items() if value != before[name]}


components = {}
for name, item in load("color.components.tokens.json").items():
    role = item["value"][1:-1]
    if not role.startswith("color.") or role not in base:
        stop(f"{name}: a component part points to a color role")
    components[name] = role
    about[name] = role[6:]

plain, night = declare(base), declare(dark)
gray_plain, gray_night = declare(neutral), declare(neutral_dark)
reset = {name: "initial" for name in sorted(plain.keys() - gray_plain.keys())}
if gray_plain.keys() - plain.keys() or any(not name.startswith("gray.") for name in reset):
    stop("The two palettes must supply the same roles")
unlike = {name for name in gray_plain if plain[name] != gray_plain[name] or night[name] != gray_night[name]}
grounds = {ground: {name: f"var({variable(name)}-on-{ground})" for name, token in base.items() if ground in token.get("on", {})} for ground in ("surface", "floating")}
# Not 0, which would never send the transitionend event that scripts wait for.
still = {name: "1" if name.startswith("scale.") else "1ms" for name in plain
         if name.startswith(("motion.", "scale.")) and name != "motion.fade"}
still["blur.change"] = "0px"
clear = {"blur.behind": "0px", "blur.top": "0px", "blur.under": "0px"}
defined = {variable(name) for name in plain}
license = f"/*!\n{(root / 'LICENSE').read_text(encoding='utf-8').strip()}\n*/\n\n"
css = license + "\n\n".join([
    "/* Generated from the tokens in https://github.com/taeyoon0137/design. Override a variable in your own file. */",
    *colors(themed(plain), themed(night)),
    block(":root", {name: value for name, value in plain.items() if not name.startswith(("color.", "component.", "gray.", "shadow."))}),
    block(":root", changed(cursor, plain), "(hover: hover) and (pointer: fine)"),
    *([block(".read", changed(reading, plain))] if changed(reading, plain) else []),
    *colors(changed(more, plain), changed(more_dark, night), "(prefers-contrast: more)"),
    "/* The neutral grays, for the whole page: <html data-design-gray=\"neutral\">. */",
    *colors(reset, reset, gray="neutral"),
    *colors({name: gray_plain[name] for name in gray_plain if name in unlike}, {name: gray_night[name] for name in gray_night if name in unlike}, gray="neutral"),
    *colors(changed(neutral_more, gray_plain), changed(neutral_more_dark, gray_night), "(prefers-contrast: more)", "neutral"),
    "/* What is see-through adds to its ground, so it has a form for each. An area of your own in the color surface or floating says so, and so does what lies on a fill, with surface. */",
    *(block(f'[data-design-on="{ground}"]', values) for ground, values in grounds.items()),
    block(":root", still, "(prefers-reduced-motion: reduce)"),
    block(':root[data-design-motion="reduce"]', still),
    block(":root", clear, "(prefers-reduced-transparency: reduce)"),
]) + "\n"


# ---------- Write DESIGN.md and the chapters ----------


def quoted(text):
    return json.dumps(text, ensure_ascii=False)


def flow(values):
    return "{" + ", ".join(f"{name}: {value}" for name, value in values.items()) + "}"


def pixels(tokens, name):
    return {key: f"{token['value']['value']:g}px" for key, token in group(tokens, name).items()}


def differing(tokens, before):
    """What a context changes, as another set of the same names."""
    return {name: token for name, token in tokens.items() if token["value"] != before[name]["value"]}


def on_surface(tokens, usual):
    """The see-through colors that need another form on gray. Where more contrast makes one solid, that form is solid too."""
    return {name: token["on"]["surface"] for name, token in tokens.items() if "on" in token and usual[name]["on"]["surface"] != usual[name]["value"]}


themes = {"light": base, "dark": dark, "light-neutral": neutral, "dark-neutral": neutral_dark}
contrasts = {"light-more": differing(more, base), "dark-more": differing(more_dark, dark),
             "light-neutral-more": differing(neutral_more, neutral), "dark-neutral-more": differing(neutral_more_dark, neutral_dark)}
for theme, tokens in themes.items():
    like = "canvas" if theme.startswith("light") else "surface"
    for name, token in tokens.items():
        if "on" in token and token["on"]["floating"] != (token["value"] if like == "canvas" else token["on"]["surface"]):
            stop(f"{theme}: {name} on floating is not the one on {like}, as the section Tokens in docs/design.md says")
head = [
    "---",
    "# Generated by scripts/build.py from tokens/ and docs/design.md in https://github.com/taeyoon0137/design. Edit those files, not this one.",
    "# These are the tokens most screens need. The neutral grays, the steps, more contrast, springs, blurs and shadows are in the rules of the chapter Tokens on each platform.",
    "version: alpha",
    f"name: {quoted(resolver['name'])}",
    f"description: {quoted(resolver['description'])}",
    "colors:",
]
for theme, tokens in list(themes.items())[:2]:
    head.append(f"  {theme}:")
    head += [f"    {role}: {quoted(paint(token['value']))}" for role, token in group(tokens, "color").items()]
    head.append(f"    primary: {quoted(f'{{colors.{theme}.action}}')}" + (" # the name other tools look for, the same as action" if theme == "light" else ""))
    other = {name[6:]: quoted(paint(form)) for name, form in on_surface(tokens, tokens).items()}
    if other:
        head.append(f"    on-surface: {flow(other)}")
head.append("typography:")
for context, tokens in (("touch", base), ("cursor", cursor)):
    head.append(f"  {context}:")
    for role, token in group(tokens, "type").items():
        value = token["value"]
        head.append(f"    {role}: " + flow({"fontSize": f"{value['fontSize']['value']:g}px", "fontWeight": f"{value['fontWeight']:g}", "lineHeight": f"{value['lineHeight']:g}"}))
head.append("rounded:")
for context, tokens in (("touch", base), ("cursor", cursor)):
    head.append(f"  {context}: {flow(pixels(tokens, 'radius'))}")
head += ["spacing:", *(f"  {quoted(name)}: {size}" for name, size in pixels(base, "space").items())]
head += [f"  {kind}-{name}: {size}" for kind in ("gap", "inset", "size") for name, size in pixels(base, kind).items()]
for context, tokens in (("reading", differing(reading, base)), ("cursor", differing(cursor, base))):
    head.append(f"  {context}: {flow({f'{kind}-{name}': size for kind in ('gap', 'inset', 'size') for name, size in pixels(tokens, kind).items()})}")
head.append("motion:")
for name, token in group(base, "motion").items():
    if token["type"] == "transition":
        value = token["value"]
        points = ", ".join(f"{point:g}" for point in value["timingFunction"])
        head.append(f"  {name}: " + flow({"duration": f"{value['duration']['value']:g}ms", "delay": f"{value['delay']['value']:g}ms",
                                          "timingFunction": curve(value["timingFunction"])}) + f" # {about['motion.' + name]}. The curve is {points}")
head.append("---")


def shown(token):
    """A value as people read it."""
    kind, value = token["type"], token["value"]
    if "percent" in token:
        return f"{token['percent']:g}%"
    if kind == "color":
        return f"`{value['hex']}`" + (f" {value['alpha'] * 100:g}%" if "alpha" in value else "")
    if kind == "shadow":
        return f"`{cast(value)}`"
    if kind == "dimension":
        return f"{value['value']:g} px"
    if kind == "duration":
        return f"{value['value'] / 1000:g} s"
    if kind == "transition":
        return f"{value['duration']['value'] / 1000:g} s, {curve(value['timingFunction'])}"
    if kind in ("number", "fontWeight"):
        return f"{value:g}"
    stop(f"scripts/build.py cannot print a {kind} in a sentence")


def table(titles, rows):
    return "\n".join(f"| {' | '.join(row)} |" for row in (titles, ["---"] * len(titles), *rows))


def text(name):
    return about.get(name) or stop(f"{name}: DESIGN.md prints its $description, so write one")


def apple(name):
    return base[name].get("apple") or stop(f"{name}: DESIGN.md prints what Apple platforms use instead, so write apple under $extensions")


regular, strong = (shown(base[f"font.weight.{name}"]) for name in ("regular", "strong"))
rows = {"gray": [], "palette": [], "color": [], "type": [], "size": [], "radius": [], "motion": [], "blur": [], "gap": [], "inset": []}


def palette_roles(colors, step):
    """List fixed RGB sources before compositing. Surface-dependent tints have no fixed step."""
    roles = []
    for role, token in group(colors, "color").items():
        value = token["value"]
        if "on" in token or role in veils or rgb(value) != rgb(step["value"]):
            continue
        opacity = f" {value['alpha'] * 100:g}%" if "alpha" in value else ""
        roles.append(f"`{role}`{opacity}")
    return ", ".join(roles) or "—"


for step, token in group(base, "gray").items():
    name = f"gray.{step}"
    swatches = [step, shown(token), shown(neutral[name]) if name in neutral else "—"]
    rows["gray"].append(swatches)
    rows["palette"].append([*swatches, *(palette_roles(colors, token) for colors in (base, dark, more, more_dark))])
for role, token in group(base, "color").items():
    rows["color"].append([f"`{role}`", shown(token), shown(dark[f"color.{role}"]), shown(neutral[f"color.{role}"]), shown(neutral_dark[f"color.{role}"]), text(f"color.{role}"), apple(f"color.{role}")])
for role, token in group(base, "type").items():
    value, smaller_size = token["value"], cursor[f"type.{role}"]["value"]["fontSize"]
    weight = f"{value['fontWeight']:g}"
    rows["type"].append([f"`{role}`", f"{value['fontSize']['value']:g} px", f"{smaller_size['value']:g} px", f"{value['lineHeight'] * 100:g}%",
                         f"{regular}, strong {strong}" if weight == regular else weight, text(f"type.{role}"), apple(f"type.{role}")])
for kind in ("size", "radius"):
    for name, token in group(base, kind).items():
        rows[kind].append([f"`{name}`", shown(token), shown(cursor[f"{kind}.{name}"]), text(f"{kind}.{name}")])
for name in dict.fromkeys(path.split(".")[1] for path in base if path.startswith("motion.")):
    token = base.get(f"motion.{name}")
    timing = shown(token) if token else "Spring, response {}, damping {}".format(
        *(shown(base[f"motion.{name}.{part}"]) for part in ("response", "damping")))
    rows["motion"].append([f"`{name}`", timing, text(f"motion.{name}")])
for name, token in group(base, "blur").items():
    rows["blur"].append([f"`{name}`", shown(token), text(f"blur.{name}")])
for name, token in group(base, "gap").items():
    rows["gap"].append([f"`gap-{name}`", shown(token), shown(reading[f"gap.{name}"]), text(f"gap.{name}")])
for name, token in group(base, "inset").items():
    rows["inset"].append([f"`inset-{name}`", shown(token), shown(cursor[f"inset.{name}"]), text(f"inset.{name}")])
rest = []  # what the start of DESIGN.md has no place for
for name in dict.fromkeys(path.split(".")[1] for path in base if path.startswith("motion.") and path.endswith(".response")):
    response, damping = (base[f"motion.{name}.{part}"] for part in ("response", "damping"))
    rest.append([f"`motion-{name}`", f"Spring, response {shown(response)}, damping {shown(damping)}, stiffness {(2 * math.pi / response['value']['value'] * 1000) ** 2:.0f}", text(f"motion.{name}")])
rest += [[f"`scale-{name}`", shown(token), text(f"scale.{name}")] for name, token in group(base, "scale").items()]
rest += [[f"`blur-{name}`", shown(token), text(f"blur.{name}")] for name, token in group(base, "blur").items()]
for name, token in group(base, "shadow").items():
    size = "{} px down, blur {} px".format(*(f"{token['value'][part]['value']:g}" for part in ("offsetY", "blur")))
    if token["value"]["offsetX"]["value"] or token["value"]["spread"]["value"] or any({**tokens[f"shadow.{name}"]["value"], "color": 0} != {**token["value"], "color": 0} for tokens in themes.values()):
        stop(f"shadow.{name}: the table of the rest in DESIGN.md has no place for an offset to the side, a spread or a size that differs by theme")
    paints = {theme: f"`{paint(tokens[f'shadow.{name}']['value']['color'])}`" for theme, tokens in themes.items()}
    if paints["dark"] != paints["dark-neutral"]:
        stop(f"shadow.{name}: the table of the rest in DESIGN.md names one color for dark")
    rest.append([f"`shadow-{name}`", f"{size}, {paints['light']}, neutral {paints['light-neutral']}, dark {paints['dark']}", text(f"shadow.{name}")])
rest.append(["`measure`", f"{shown(base['measure'])} em", text("measure")])
rest.append(["`font-family`", f"`{fonts(base['font.family']['value'])}`", f"{text('font.family')}. In an app for Apple platforms, name no font"])
rest.append(["`font-weight-strong`", strong, text("font.weight.strong")])
paints = {name: {**{f"`{role}`": f"`{paint(token['value'])}`" for role, token in group(tokens, "color").items()}, **{f"`{role[6:]}` on `surface`": f"`{paint(form)}`" for role, form in on_surface(tokens, themes[name.removesuffix("-more")]).items()}}
          for name, tokens in {**themes, **contrasts}.items()}
rows["neutral"] = [[role, value, paints["dark-neutral"][role]] for role, value in paints["light-neutral"].items()]
rows["contrast"] = [[role, *(paints[f"{theme}-more"].get(role, "the same") for theme in themes)] for role in dict.fromkeys(role for name in contrasts for role in paints[name])]
tables = {
    "components": table(["Token", "Role"], [[f"`{variable(name)[9:]}`", f"`{about[name]}`"] for name in components]),
    "neutral": table(["Role", "`light-neutral`", "`dark-neutral`"], rows["neutral"]),
    "contrast": table(["Role", "`light-more`", "`dark-more`", "`light-neutral-more`", "`dark-neutral-more`"], rows["contrast"]),
    "rest": table(["Token", "Value", "Use for"], rest),
    "palette": table(["Step", "Cool gray", "Neutral gray", "Light", "Dark", "`light-more`", "`dark-more`"], rows["palette"]),
    "gray": table(["Step", "Cool gray", "Neutral gray"], rows["gray"]),
    "color": table(["Role", "Light", "Dark", "Neutral, light", "Neutral, dark", "Use for", "On Apple platforms"], rows["color"]),
    "type": table(["Role", "Touch", "Mouse, trackpad", "Line height", "Weight", "Use for", "Apple platforms"], rows["type"]),
    "size": table(["Size", "Touch", "Mouse, trackpad", "Use for"], rows["size"]),
    "radius": table(["Corner", "Touch", "Mouse, trackpad", "Use for"], rows["radius"]),
    "motion": table(["Movement", "Timing", "Use for"], rows["motion"]),
    "blur": table(["Blur", "Radius", "Use for"], rows["blur"]),
    "gap": rows["gap"] and table(["Distance", "Working", "Reading", "Use for"], rows["gap"]),
    "inset": rows["inset"] and table(["Inset", "Touch", "Mouse, trackpad", "Use for"], rows["inset"]),
}


def said(tokens, name):
    """A token or all tokens of a group, as people read them in a sentence."""
    if name in tokens:
        return shown(tokens[name]) + ("em" if name == "measure" else "")
    values = [shown(token).rpartition(" ") for token in group(tokens, name).values()]
    if values and len({unit for _, _, unit in values}) == 1:
        return f"{', '.join(value for value, _, _ in values)} {values[0][2]}"


def filled(name, korean=False):
    """The text for {{radius.sm}}, a value, {{space}}, all values of a group, or {{table color}}, a table. None if there is none."""
    path, _, key = name.rpartition(".")
    if name.startswith("table "):
        return (in_korean(tables[name[6:]]) if korean else tables[name[6:]]) if tables.get(name[6:]) else None
    if key == "range" and key in base.get(path, {}):
        return ("{}~{}%" if korean else "{} to {}%").format(*base[path][key])
    if key == "apple" and path in base:
        return apple(path)
    value = said(base, name)
    for tokens, when in ((cursor, "마우스는 {}" if korean else "{} with a mouse"), (dark, "다크는 {}" if korean else "{} in dark")):
        if value and said(tokens, name) != value:
            value = f"{value} ({when.format(said(tokens, name))})"
            break
    return re.sub(r"(?<=\d) s\b", "초", value) if korean and value else value


# ---------- The Korean edition ----------

# docs/ko/words.json holds the Korean of every text that comes from tokens/ and of the heads of the tables. Numbers are put into Korean here.
words = json.loads((root / "docs/ko/words.json").read_text(encoding="utf-8"))
behind = []  # where the Korean edition does not say what the English one says. Only --check fails, so the English can be written first
numbers = [(r"^Spring, response ([\d.]+) s, damping ([\d.]+)", r"스프링, 응답 \1초, 감쇠 \2"), (r", stiffness (\d+)$", r", 강성 \1"), (r"^([\d.]+) s, ", r"\1초, "),
           (r"^(\d+), strong (\d+)$", r"\1, 강조 \2"), (r"^(\d+) px down, blur (\d+) px, (`[^`]+`), neutral (`[^`]+`), dark ", r"아래로 \1 px, 흐림 \2 px, \3, 중성 \4, 다크 ")]


def in_korean(table):
    def cell(text):
        if text in words:
            return words[text]
        done = text
        for form, korean in numbers:
            done = re.sub(form, korean, done)
        if done == text and re.search(r"[A-Za-z]{3,}", re.sub(r"`[^`]*`", "", text)):
            behind.append(f"docs/ko/words.json has no Korean for {text!r}")
        return done
    return "\n".join(f"| {' | '.join(cell(part) for part in row[2:-2].split(' | '))} |" for row in table.split("\n"))


skill = "skills/design/"  # everything an agent needs, in one folder that can be installed


def twin(name):
    """The Korean file of an English one. A file without one, such as AGENTS.md, stays what it is."""
    if name == "guide":
        return "guide/ko"
    if name in cards:  # Both indexes lead directly to the same English cards.
        return name
    korean = re.sub(r"^docs/", "docs/ko/", re.sub(r"^guide/(?!figures/|ko/)", "guide/ko/", re.sub(r"^(DESIGN|README)\.md$", r"\1.ko.md", name)))
    return korean if korean in pages or (root / korean).is_file() else name


figures = root / "guide/figures"
problems = []  # collected, so that one run shows everything that is wrong with the documents


def picture(match, page):
    """<!-- figure: name | what it shows --> becomes the text in docs/figures/name.md, guide/figures/name.png or .svg, or a link to name.mp4. Without a file it is left out."""
    name, _, words = match[2].partition("|")
    drawn = root / ("docs/ko/figures" if ".ko." in page or "/ko/" in page else "docs/figures") / f"{name.strip()}.md"  # both sides, both themes and the words for each, written when the pictures were taken
    if match[1] == "figure" and drawn.is_file():
        # The Korean pictures have the same names in guide/ko/figures/. One without Korean words in it is there only once.
        place = lambda file: posixpath.relpath("guide/ko/figures/" + file[1] if "docs/ko/" in drawn.as_posix() and (root / "guide/ko/figures" / file[1]).is_file() else "guide/figures/" + file[1], posixpath.dirname(page) or ".")
        shown = re.sub(r"\.\./figures/([\w-]+\.\w+)", place, drawn.read_text(encoding="utf-8").strip()) + "\n\n"
        return "<!-- a row -->\n\n" + shown + "<!-- end of the row -->\n\n" if re.search(r"</picture>\n\n(?!<picture>)[^\n]+\n\n<picture>", shown) else shown  # each picture with its own words: the website shows them in one row
    words = re.sub(r"\s*\|\s*", "; ", words.strip()).replace("[", "(").replace("]", ")")
    for end in ("mp4",) if match[1] == "video" else ("png", "svg"):
        if (figures / f"{name.strip()}.{end}").is_file():
            place = posixpath.relpath(f"guide/figures/{name.strip()}.{end}", posixpath.dirname(page) or ".")
            return f"[{'영상' if '/ko/' in page else 'Film'}: {words}]({place})\n\n" if match[1] == "video" else f"![{words}]({place})\n\n"
    return ""


def finish(page, source):
    """Fill in the tokens and pictures of one page. Notes for the people who write the guide stay in src/."""
    text = (root / source).read_text(encoding="utf-8")

    def fill(match):
        value = filled(match[1], page in korean)
        if value is None:
            problems.append(f"{source}: {match[0]} is neither a token, a group with one unit nor a table")
        return value or match[0]

    # Code keeps its comments, because they tell people what to write there.
    pieces = re.split(r"(^```.*?^```$)", text, flags=re.M | re.S)
    for index in range(0, len(pieces), 2):
        piece = re.sub(r"^<!-- (figure|video): (.*?) -->\n", lambda match: picture(match, page), pieces[index], flags=re.M)
        piece = re.sub(r"^<!--(?! (?:a|end of the) row ).*?-->\n|[ \t]*<!--(?! (?:a|end of the) row ).*?-->", "", piece, flags=re.M | re.S)
        piece = re.sub(r"\n{3,}", "\n\n", piece)
        pieces[index] = re.sub(r"\{\{(.*?)\}\}", fill, piece)
        if re.search(r"\{\{|\}\}", re.sub(r"\{\{.*?\}\}", "", pieces[index])):
            problems.append(f"{source}: a {{{{ or }}}} has no partner")
    return "".join(pieces)


sources = {"DESIGN.md": "docs/design.md"}
sources.update({f"guide/{path.relative_to(root / 'docs/guide').as_posix()}": path.relative_to(root).as_posix()
                for path in sorted((root / "docs/guide").rglob("*.md"))})
korean = {re.sub(r"^guide/", "guide/ko/", page).replace("DESIGN.md", "DESIGN.ko.md"): source.replace("docs/", "docs/ko/") for page, source in sources.items()}
behind += [f"{source} is missing" for source in korean.values() if not (root / source).is_file()]
# The rules for agents: one card for each thing on a screen. Its first line names the chapters it was written from, the one for people who want to know more first.
rules, cards = {}, {}
for path in sorted((root / "docs/rules").glob("*.md")):
    page, source = f"{skill}rules/{path.name}", path.relative_to(root).as_posix()
    of = re.match(r"<!-- chapters: ([\w/, -]+) -->\n", path.read_text(encoding="utf-8"))
    cards[page], rules[page] = [f"guide/{name.strip()}.md" for name in of[1].split(",")] if of else ["DESIGN.md"], source
    problems += [f"{source}: the first line has to name its chapters, such as <!-- chapters: layout, controls -->"] if not of else [f"{source}: there is no {name}" for name in cards[page] if name not in sources]
problems += [f"{sources[page]}: no card in docs/rules/ is written from this chapter" for page in sources if page.startswith("guide/") and not any(page in of for of in cards.values())]
korean = {page: source for page, source in korean.items() if (root / source).is_file()}
english, pages = list(sources), {**sources, **korean, **rules}
sources.update({**korean, **rules})
bodies = {page: finish(page, source) for page, source in sources.items()}
# The skill is installed without the rest of the repository. A rule links to its entry beside it, and to a chapter by its address.
for page in rules:
    bodies[page] = re.sub(r"\]\((?:\.\./)+(guide/[^)]+)\)", r"](https://github.com/taeyoon0137/design/blob/main/\1)", bodies[page]).replace("../DESIGN.md", "../SKILL.md")


# ---------- Check the documents ----------


def prose(text):
    return re.sub(r"^```.*?^```$", "", text, flags=re.M | re.S)


def titles(text):
    """The names GitHub gives to the titles, in their order. The second title with the same words gets -1."""
    found = []
    for title in re.findall(r"^#+ (.+)$", prose(text), re.M):
        title = re.sub(r"\[(.*?)\]\(.*?\)", r"\1", title)
        name = first = re.sub(r"[^\w -]", "", title.strip().lower()).replace(" ", "-")
        count = 0
        while name in found:
            count += 1
            name = f"{first}-{count}"
        found.append(name)
    return found


def anchors(text):
    return set(titles(text))


def links(text):
    """The links of a text that lead to a file or section beside it, as (path, section)."""
    text = re.sub(r"`[^`\n]*`", "", re.sub(r"<!--.*?-->", "", prose(text), flags=re.S))
    return [goal.partition("#")[::2] for goal in re.findall(r"\]\(([^)\s]+)", text) if not re.match(r"[a-z][a-z+.-]*:|//", goal)]


# The Korean sources keep the links of the English ones. Here each gets the Korean page and the title that stands in the same place there.
order = {page: titles(body) for page, body in bodies.items()}


def lead(text, page, name):
    """The links of an English file as they have to be in its Korean one."""
    def turn(match):
        there = re.match(r"https://github\.com/taeyoon0137/design/(?:blob|tree)/main/", match[1])
        if not there and re.match(r"[a-z][a-z+.-]*:|//", match[1]):
            return match[0]
        path, _, section = match[1][there.end() if there else 0:].partition("#")
        goal = posixpath.normpath(path if there else posixpath.join(posixpath.dirname(page), path)) if path else page
        other = twin(goal)
        if section and other != goal:
            before, after = (order.get(one) or titles((root / one).read_text(encoding="utf-8")) for one in (goal, other))
            if section in before and len(before) == len(after):
                section = after[before.index(section)]
            else:
                behind.append(f"{name} links to {goal}#{section}, a section that {other} does not have in the same place")
                section = ""
        path = there[0] + other if there else posixpath.relpath(other, posixpath.dirname(name) or ".") if path else ""
        return f"]({path}{'#' + section if section else ''})" if path or section else f"]({posixpath.basename(name)})"
    return "".join(piece if piece.startswith(("```", "`")) else re.sub(r"\]\(([^)\s]+)\)", turn, piece)
                   for piece in re.split(r"(^```.*?^```$|`[^`\n]*`)", text, flags=re.M | re.S))


for page in english:
    if twin(page) != page:
        bodies[twin(page)] = lead(bodies[twin(page)], page, twin(page))
# One order of work and one index for both entries. A question needs no capture manual.
top, _, first = (root / "docs/skill.md").read_text(encoding="utf-8").partition("\n---\n")
first, _, review = first.partition("\n## Look at it\n")
if not review:
    stop("docs/skill.md needs a section called Look at it")


def entry_section(title):
    heading = "## " + title + "\n"
    text = bodies["DESIGN.md"].partition(heading)[2].partition("\n## ")[0]
    if not text:
        stop(f"docs/design.md needs a section called {title}")
    return heading + text.rstrip()


steps = entry_section("Work in this order").replace("](#check-and-report)", "](review.md)")
index = entry_section("Which card to open").replace("](skills/design/rules/", "](rules/")
common = entry_section("Rules for every screen").replace("](guide/", "](https://github.com/taeyoon0137/design/blob/main/guide/")
for slot, section in (("{{steps}}", steps), ("{{cards}}", index), ("{{common}}", common)):
    if first.count(slot) != 1:
        stop(f"docs/skill.md needs {slot} once")
    first = first.replace(slot, section)
sources[skill + "SKILL.md"] = sources[skill + "review.md"] = "docs/skill.md"
bodies[skill + "SKILL.md"] = first.strip() + "\n"
bodies[skill + "review.md"] = "# Look at it\n\n" + re.sub(r"^### ", "## ", review.strip(), flags=re.M) + "\n"


def card_rows(body):
    return [[path for path, _ in links(row) if path in cards] for row in body.splitlines() if row.startswith("|") and "skills/design/rules/" in row]


if card_rows(bodies["DESIGN.md"]) != card_rows(bodies["DESIGN.ko.md"]):
    problems.append("Each row of the Korean task index must open the same cards in the same order as the English row")
routes = {path for row in index.splitlines() if row.startswith("|") for path, _ in links(row)}
for page in rules:
    if page[len(skill):] not in routes:
        problems.append(f"The task table in docs/design.md needs a route to {page}")
pages = {page: ("\n".join(head) + "\n\n" if page.startswith("DESIGN.") else (top + "\n---\n\n" if page.endswith("SKILL.md") else "") + f"<!-- Generated by scripts/build.py. Edit {sources[page]} instead. -->\n\n") + body
         for page, body in bodies.items()}
# One decision aid, readable both inside design and as an independent skill.
perspective = "skills/user-perspective/SKILL.md"
card = skill + "rules/user-perspective.md"
description = bodies[card].split("\n\n")[1].strip()
sources[perspective] = rules[card]
pages[perspective] = f"---\nname: user-perspective\ndescription: {json.dumps(description)}\n---\n" + pages[card]
pages[skill + "tokens.yaml"] = "\n".join([*head[1:-1], "components:", *(f"  {name[10:]}: {about[name]}" for name in components)]) + "\n"


# Limits include generated headers and expanded links. Tool output budgets vary.
limits = {"DESIGN.md": 24000, perspective: 5000, skill + "SKILL.md": 15000, skill + "review.md": 5000}
for page, text in pages.items():
    most = 5000 if page in rules else limits.get(page, math.inf)
    if len(text.encode("utf-8")) > most:
        problems.append(f"{sources[page]}: {page} has {len(text.encode('utf-8')):,} bytes. Keep it within {most:,} bytes")

for page, body in bodies.items():
    if re.search(r"^```ya?ml", body, re.M):
        problems.append(f"{sources[page]}: a YAML block would be read as more tokens")
    if re.search(r"`@[\w./-]+\.\w+(#[\w-]+)?`", body):
        problems.append(f"{sources[page]}: a file reference breaks when the page is read alone")

# Links. The guide is also handed out without the rest of the repository, so its links stay inside it.
sections = {page: anchors(body) for page, body in bodies.items()}
waiting = [page for page in ("DESIGN.md", "DESIGN.ko.md", skill + "SKILL.md") if page in pages]
reached = set(waiting)
while waiting:
    page = waiting.pop()
    by_address = re.findall(r"github\.com/taeyoon0137/design/blob/main/(guide/[\w/-]+\.md)(?:#([\w-]+))?", bodies[page]) if page in rules else []
    for path, section in [*links(bodies[page]), *by_address]:
        goal = path if (path, section) in by_address else posixpath.normpath(posixpath.join(posixpath.dirname(page), path)) if path else page
        if goal not in pages and not (goal.startswith("guide/") and (root / goal).is_file()):
            problems.append(f"{sources[page]} links to {path}, which is not part of the guide. Link to files outside of it by their address on GitHub")
        elif section and section not in sections.get(goal, ()):
            problems.append(f"{sources[page]} links to {goal}#{section}, a section that does not exist")
        if goal in bodies and goal not in reached:
            reached.add(goal)
            waiting.append(goal)
for page in sorted(bodies.keys() - reached):
    problems.append(f"{sources[page]}: no page of the guide leads here from DESIGN.md")

written = re.compile(r"docs/(?:ko/)?(?:design\.md$|skill\.md$|guide/|rules/|figures/)")  # what the pages above are made from
known = {*pages, *(str(folder) for page in pages for folder in Path(page).parents)}  # what the build makes, with its folders
documents = [*(name for name in ("README.md", "README.ko.md", "AGENTS.md") if (root / name).is_file()), *(path.relative_to(root).as_posix() for folder in ("docs", ".changeset") for path in sorted((root / folder).rglob("*.md")) if not written.match(path.relative_to(root).as_posix()))]
for name in documents:
    for path, section in links((root / name).read_text(encoding="utf-8")):
        goal = posixpath.normpath(posixpath.join(posixpath.dirname(name), path)) if path else name
        if goal not in known and not (root / goal).exists():
            problems.append(f"{name} links to {path}, which does not exist")
        elif section and goal.endswith(".md"):
            if section not in (sections[goal] if goal in sections else anchors((root / goal).read_text(encoding="utf-8"))):
                problems.append(f"{name} links to {goal}#{section}, a section that does not exist")
# Links by address lead to a published version, so only the file and the section have to exist here.
address = re.compile(r"https://(?:github\.com/taeyoon0137/design/(?:blob|tree)|raw\.githubusercontent\.com/taeyoon0137/design)/[^/\s]+/([\w./-]*[\w-])(?:#([\w-]+))?")
for name, text in [*((sources[page], body) for page, body in bodies.items()), *((name, (root / name).read_text(encoding="utf-8")) for name in documents)]:
    for goal, section in address.findall(text):
        if goal not in known and not (root / goal).exists():
            problems.append(f"{name} links to {goal} on GitHub, which does not exist here")
        elif section and goal.endswith(".md") and section not in (sections[goal] if goal in sections else anchors((root / goal).read_text(encoding="utf-8"))):
            problems.append(f"{name} links to {goal}#{section} on GitHub, a section that does not exist here")

web = {name: (root / "src" / name).read_text(encoding="utf-8") for name in ("controls.css", "moves.js", "check.mjs", "film.mjs")}
if [base[f"motion.enter.{part}"]["value"] for part in ("response", "damping")] != [{"value": int(re.search(r"const response = (\d+)", web["moves.js"])[1]), "unit": "ms"}, 1]:
    stop("src/moves.js: the spring of drag() is motion.enter, so change its response with the token. It is written for a damping of 1")
if [float(part) for part in re.search(r"spring\(at - goal, speed, (\d+), ([\d.]+)\)", web["moves.js"]).groups()] != [base["motion.move.response"]["value"]["value"], base["motion.move.damping"]["value"]]:
    stop("src/moves.js: the spring of room() is motion.move, so change its numbers with the token")
if [float(part) for part in re.search(r"const time = (\d+), way .* x1 = Math\.min\(([\d.]+),.* x2 = ([\d.]+), y2 = ([\d.]+)", web["moves.js"]).groups()] != [base["motion.travel"]["value"]["duration"]["value"], *(base["motion.travel"]["value"]["timingFunction"][n] for n in (0, 2, 3))]:
    stop("src/moves.js: travel() is motion.travel, so change its numbers with the token")
# A switch of the page asks for less motion as well as the setting of the system does. Both get the same rules.
calm = re.findall(r"^@media \(prefers-reduced-motion: reduce\) \{\n(.*?)^\}\n", web["controls.css"], re.M | re.S)
if len(calm) != 1 or web["controls.css"].count("(prefers-reduced-motion") != 1:
    stop("src/controls.css: keep everything for reduced motion in one block, which starts and ends at the start of a line")
web["controls.css"] = web["controls.css"].replace(calm[0] + "}\n", calm[0] + '}\n:where([data-design-motion="reduce"]) {\n' + calm[0] + "}\n")
# A picture in CSS cannot read a variable, so a gray in one is written as {control} and filled in here for every theme, palette and contrast.
drawn = dict(re.findall(r"^  (--[a-z-]+): (url\(.*\{[a-z-]+\}.*\));\n", web["controls.css"], re.M))
def draw(tokens):
    return {name: re.sub(r"\{([a-z-]+)\}", lambda match: "%23" + tokens[f"color.{match[1]}"]["value"]["hex"][1:], picture) for name, picture in drawn.items()}
here = "/* build.py: pictures with a gray */"
if not drawn or web["controls.css"].count(here) != 1:
    stop(f"src/controls.css: keep the pictures with a gray and one line {here}")
for name, picture in drawn.items():
    web["controls.css"] = web["controls.css"].replace(f"  {name}: {picture};\n", "")
web["controls.css"] = web["controls.css"].replace(here, "\n".join([
    *colors(draw(base), draw(dark)), *colors(draw(more), draw(more_dark), "(prefers-contrast: more)"),
    *colors(draw(neutral), draw(neutral_dark), gray="neutral"), *colors(draw(neutral_more), draw(neutral_more_dark), "(prefers-contrast: more)", "neutral")]))
typed = re.findall(r"(?:#|%23)(?!0{3}\b|f{3}\b)[0-9a-f]{3,8}\b|\brgba?\([^)]*\)", re.sub(r"/\*.*?\*/", "", (root / "src/controls.css").read_text(encoding="utf-8"), flags=re.S))
if typed:
    problems.append(f"src/controls.css types a color instead of a token: {sorted(set(typed))}")
names = [*documents, *sources.values(), *(f"{folder}/{path.name}" for folder in ("src", "preview") for path in sorted((root / folder).glob("*.*[a-z]")) if path.suffix != ".md")]
for name in names:
    source = (root / name).read_text(encoding="utf-8")
    # A script may put a name together, as in `--design-type-${name}`.
    unknown = set(re.findall(r"--design-[a-z0-9-]*[a-z0-9](?![a-z0-9-]*\$\{)", source)) - defined
    if unknown:
        problems.append(f"{name} uses variables that no token defines: {sorted(unknown)}")
    if re.search(r"letter-spacing\s*:", source):
        problems.append(f"{name} sets letter spacing, which the guide leaves to the font")
    unknown = {word for words in re.findall(r'class="([^"]+)"', source) for word in words.split()} - set(re.findall(r"\.([a-z]+)", web["controls.css"]))
    if unknown:
        problems.append(f"{name} uses classes that src/controls.css does not have: {sorted(unknown)}")
    ids = re.findall(r'\sid="([^"]+)"', source) if name.endswith(".html") else []
    if len(set(ids)) < len(ids):
        problems.append(f"{name} gives several elements one id: {sorted({name for name in ids if ids.count(name) > 1})}")
if problems:
    stop("\n".join(dict.fromkeys(problems)))


# ---------- Compare the two languages ----------

# docs/ko/seen.json says which English each Korean section was written from, as a short hash. A section whose English has changed since has to be read again.
noted = root / "docs/ko/seen.json"
seen = json.loads(noted.read_text(encoding="utf-8")) if noted.is_file() else {}
both = {name: twin(name) for name in ("docs/design.md", *(path.relative_to(root).as_posix() for folder in ("guide", "figures") for path in sorted((root / "docs" / folder).rglob("*.md"))),
                                      "README.md", *(name for name in documents if re.fullmatch(r"docs/(?!editing|skill)[^/]+\.md", name)))}  # docs/editing.md is for who writes the guide, docs/skill.md for agents
now = {}


def parts_of(text):
    """The sections of a file as (title, text), beginning with what stands before the first title."""
    pieces = re.split(r"^(#+ .+)$", re.sub(r"^```.*?^```$", lambda code: code[0].replace("\n#", "\n "), text, flags=re.M | re.S), flags=re.M)
    return [("", pieces[0]), *zip(pieces[1::2], pieces[2::2])]


def shape(title, text, page, other):
    """What a section and its Korean have to share: its level, links, tokens, pictures, code, lists, tables and rules."""
    if page != other:
        text = lead(text, page, other)
    plain = prose(text)
    return {"level": len(title.split(" ")[0]), "links": sorted(link for link in re.findall(r"(?:\]\(|src=\"|srcset=\")([^)\s\"]+)", plain) if not link.startswith("README")), "tokens": sorted(re.findall(r"\{\{.*?\}\}", text)),
            "pictures": [name.strip() for name in re.findall(r"^<!-- (?:figure|video): ([^|]*?)(?:\|.*)?-->$", plain, re.M) if (figures.parent.parent / "docs/figures" / f"{name.strip()}.md").is_file() or any(figures.glob(f"{name.strip()}.*"))],
            "blocks of code": len(re.findall(r"^```", text, re.M)), "items": len(re.findall(r"^\s*(?:[-*]|\d+\.) ", plain, re.M)), "rows": len(re.findall(r"^\|", plain, re.M)),
            "rules": len(re.findall(r"^\s*(?:(?:[-*]|\d+\.) )?\*\*", plain, re.M))}


for name, other in both.items():
    if other == name:
        behind.append(f"{name} has no Korean")
        continue
    ones, twos = (parts_of((root / file).read_text(encoding="utf-8")) for file in (name, other))
    now[name] = {title or "Start": hashlib.sha256(text.encode("utf-8")).hexdigest()[:10] for title, text in ones}
    if asked.translated is None:
        for removed in seen.get(name, {}).keys() - now[name].keys():
            behind.append(f"{name}: {removed} removed. Check its Korean and run --translated {name}")
    if len(ones) != len(twos):
        behind.append(f"{other} has {len(twos) - 1} titles and {name} has {len(ones) - 1}")
        continue
    made = written.match(name)  # its Korean source still has the links of the English one
    for (title, one), (_, two) in zip(ones, twos):
        here = f"{other}, {title or 'before the first title'}"
        first, second = shape(title, one, name, name if made else other), shape(_, two, name, name)
        if name.startswith("docs/figures/"):
            first["links"], second["links"] = (sorted(re.findall(r"figures/[\w-]+\.png", text)) for text in (one, two))
        for what in first:
            if first[what] != second[what]:
                behind.append(f"{here}: other {what} than in English, {first[what]} there and {second[what]} here")
        strange = set(re.findall(r"[\u3040-\u30ff\u4e00-\u9fff]", two)) - set(one)
        for mark in re.findall(r"(?<![\w*])\*{1,2}(?=\S)[^*\n]+?[^\w\s*]\*{1,2}(?=\w)", re.sub(r"`[^`\n]*`", "``", prose(two))):
            behind.append(f"{here}: Markdown shows the stars of {mark!r}, because a sign stands before the last ones and a letter after them. Let the sign or the letter stand on the other side")
        if strange:
            behind.append(f"{here}: Chinese or Japanese letters {sorted(strange)}")
        if seen.get(name, {}).get(title or "Start") != now[name][title or "Start"] and asked.translated is None:
            behind.append(f"{here}: the English has changed. Bring the Korean in line, then run python3 scripts/build.py --translated {name}")


def note(file, seen, now, names):
    """Write down that the other edition of these files, or of all, says what they say now."""
    if set(names) - now.keys():
        stop(f"Has no other edition: {', '.join(sorted(set(names) - now.keys()))}")
    seen = {name: now[name] if name in (names or now) else seen.get(name, {}) for name in now}
    file.write_text(json.dumps(seen, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if asked.translated is not None:
    note(noted, seen, now, asked.translated)

# docs/rules/seen.json says the same for the cards: which text of its chapters each card was written from.
ruled = root / "docs/rules/seen.json"
seen = json.loads(ruled.read_text(encoding="utf-8")) if ruled.is_file() else {}
marks = {name: dict(titles_now) for name, titles_now in now.items() if name.startswith("docs/guide/")}
for name in marks:  # the times and words of a case stand beside its pictures
    for scene in re.findall(r"^<!-- figure: (case-[\w-]+)", (root / name).read_text(encoding="utf-8"), re.M):
        marks[name][scene] = hashlib.sha256((root / f"docs/figures/{scene}.md").read_bytes()).hexdigest()[:10]
now = {rules[page]: {chapter: marks[sources[chapter]] for chapter in of if sources.get(chapter) in marks} for page, of in cards.items()}
if asked.ruled is not None:
    note(ruled, seen, now, asked.ruled)
else:
    for card, chapters in now.items():
        for removed in seen.get(card, {}).keys() - chapters.keys():
            behind.append(f"{card}: check rules from {removed} before running --ruled {card}")
        for chapter, titles_now in chapters.items():
            previous = seen.get(card, {}).get(chapter, {})
            changed = [title.lstrip("# ") for title in sorted(previous.keys() | titles_now.keys()) if previous.get(title) != titles_now.get(title)]
            if changed:
                behind.append(f"{card}: {sources[chapter]} has changed in {', '.join(changed)}. Bring the card in line, then run python3 scripts/build.py --ruled {card}")
behind = list(dict.fromkeys(behind))


# ---------- Write the tokens for other tools ----------


colored = ("color.", "component.", "gray.", "shadow.")
parts_only = ("font.size.", "font.line-height.", "font.letter-spacing", "type-size.")  # already inside the text roles


def plainly(tokens, usual=None):
    """Tokens with their final values as groups of the token format. The sources need this script for the hue of a see-through gray."""
    tree = {}
    for name, token in tokens.items():
        path = re.sub(r"^color\.", "", name)
        *groups, last = path.split(".")
        node = tree
        for part in groups:
            node = node.setdefault(part, {})
        node[last] = {"$type": token["type"], "$value": token["value"], **({"$description": about[name]} if name in about else {})}
    for name, form in on_surface(tokens, usual or tokens).items():
        tree.setdefault("on-surface", {})[name[6:]] = {"$type": "color", "$value": form}
    return tree


def only(tokens, themed):
    return {name: token for name, token in tokens.items() if name.startswith(colored) == themed and not name.startswith(parts_only)}


exported = json.dumps({
    "$schema": "https://www.designtokens.org/schemas/2025.10/format.json",
    "$description": "Generated from the tokens in https://github.com/taeyoon0137/design, with every value final. base is for touch. A group with fewer names holds only what changes. DESIGN.md explains the groups.",
    "base": plainly(only(base, False)), "cursor": plainly(only(differing(cursor, base), False)), "reading": plainly(only(differing(reading, base), False)),
    **{theme: plainly(only(tokens, True), themes[theme.removesuffix("-more")]) for theme, tokens in {**themes, **contrasts}.items()},
}, ensure_ascii=False, indent=1) + "\n"


# The CLI and MCP read the same snapshot. Only the text is bundled. Keep
# illustrations in the guide and never load them during a lookup.
references = {name: text for name, text in pages.items() if name.endswith((".md", ".yaml"))}
references.update({"tokens.json": exported, "tokens.css": css, **{name: license + web[name] for name in ("controls.css", "moves.js")}})
guide_id = hashlib.sha256(json.dumps(references, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]
entry = skill + "SKILL.md"
if references[entry].count("@GUIDE_ID@") != 1:
    stop("docs/skill.md must contain one @GUIDE_ID@")
pages[entry] = references[entry] = references[entry].replace("@GUIDE_ID@", guide_id)
catalog = {
    "id": guide_id, "files": references,
    "cards": {Path(page).stem: of for page, of in cards.items()},
    "anchors": {page: titles(text) for page, text in references.items() if page.endswith(".md")},
}


# ---------- Finish ----------

stray = sorted({path.relative_to(root).as_posix() for folder, kind in (("guide", "*.md"), ("skills", "*.*")) for path in (root / folder).rglob(kind) if path.is_file()} - pages.keys())
if check:
    late = [page for page, text in pages.items() if not (root / page).exists() or (root / page).read_bytes() != text.encode("utf-8")]
    if late or stray:
        behind.append(f"Out of date: {', '.join(late + stray)}. Edit tokens/ or docs/, run python3 scripts/build.py and commit the result.")
    if behind:
        stop("\n".join(behind))
    print("DESIGN.md, guide/ and skills/ match tokens/ and docs/, in English and Korean")
else:
    for page, text in pages.items():
        (root / page).parent.mkdir(parents=True, exist_ok=True)
        if not (root / page).is_file() or (root / page).read_bytes() != text.encode("utf-8"):
            (root / page).write_bytes(text.encode("utf-8"))
    for page in stray:
        (root / page).unlink()
    for folder in ("skills", "guide"):
        for path in sorted((root / folder).rglob("*"), reverse=True):
            if path.is_dir() and not path.is_symlink() and not any(path.iterdir()):
                path.rmdir()
    print(f"DESIGN.md and {len(english) - 1} chapters in guide/, {len(korean)} of {len(english)} files in Korean, {len(rules)} files in {skill}rules/")
    for text in behind:
        print(f"Behind: {text}")
    out = root / "dist"
    out.mkdir(exist_ok=True)
    # The guide with all its chapters. Its links work because the files keep their places. The fixed date gives the same bytes every time.
    with zipfile.ZipFile(out / "guide.zip", "w", zipfile.ZIP_DEFLATED) as bundle:
        pictures = [path.relative_to(root).as_posix() for path in [*sorted(figures.glob("*")), *sorted((root / "guide/ko/figures").glob("*"))] if path.suffix in (".png", ".svg", ".mp4")]
        for name in ["LICENSE", *sorted(pages), *pictures]:
            entry = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.external_attr = 0o644 << 16
            bundle.writestr(entry, (root / name).read_bytes())
    # Each installed skill is self-contained, including its license.
    with open(out / "skill.tar.gz", "wb") as file, gzip.GzipFile("", "wb", mtime=0, fileobj=file) as packed, tarfile.open(fileobj=packed, mode="w") as bundle:
        contents = {name.removeprefix("skills/"): name for name in pages if name.startswith("skills/")}
        for folder in ("design", "user-perspective"):
            contents[folder + "/LICENSE"] = "LICENSE"
        for destination, name in sorted(contents.items()):
            data = (root / name).read_bytes()
            entry = tarfile.TarInfo(destination)
            entry.size, entry.mode = len(data), 0o644
            bundle.addfile(entry, io.BytesIO(data))
    for name, source in {"tokens.css": css, "tokens.json": exported, **{name: license + source for name, source in web.items()}}.items():
        (out / name).write_bytes(source.encode("utf-8"))
    with zipfile.ZipFile(out / "design.pyz", "w") as bundle:
        for name, data in (("__main__.py", (root / "scripts/design.py").read_bytes()),
                           ("guide.json", json.dumps(catalog, ensure_ascii=False).encode()),
                           ("LICENSE", (root / "LICENSE").read_bytes())):
            bundle.writestr(zipfile.ZipInfo(name), data, compress_type=zipfile.ZIP_DEFLATED)
    for name in ["guide.zip", "skill.tar.gz", "design.pyz", "tokens.css", "tokens.json", *web]:
        digest = hashlib.sha256((out / name).read_bytes()).hexdigest()
        (out / f"{name}.sha256").write_bytes(f"{digest}  {name}\n".encode("utf-8"))
        print(f"{digest}  dist/{name}")
