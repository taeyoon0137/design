"""Build DESIGN.md and the CSS bundle from tokens/ and src/guide.md (Python 3.9+).

tokens/ follows the Design Tokens Community Group format, 2025.10: https://www.designtokens.org/tr/2025.10/
DESIGN.md follows version alpha of https://github.com/google-labs-code/design.md
The rules of both that matter here are checked before anything is written.
"""
import argparse
import hashlib
import json
import math
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
parser.add_argument("--check", action="store_true", help="write nothing, and fail when DESIGN.md is out of date")
check = parser.parse_args().check
ours = "io.github.taeyoon0137.design"  # holds what the token format has no place for, under $extensions


def stop(message):
    raise SystemExit(message)


# ---------- Read the tokens ----------


def number(value, low=-math.inf, high=math.inf):
    return type(value) in (int, float) and low <= value <= high


def rgb(color):
    return list(bytes.fromhex(color["hex"][1:]))


# How each type is written in this project, and the test for it. The format allows more, such as rem and other color spaces.
kinds = {
    "color": ('{"colorSpace": "srgb", "components": [1, 1, 1], "hex": "#ffffff"}, the same color in components and hex',
              lambda v: v.keys() == {"colorSpace", "components", "hex"} and v["colorSpace"] == "srgb"
              and re.fullmatch("#[0-9a-f]{6}", v["hex"]) and all(number(part, 0, 1) for part in v["components"])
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


def resolve(**choice):
    """Merge the files for one context of each modifier, then replace every alias with its value."""
    tokens = {}
    for step in resolver["resolutionOrder"]:
        _, group, name = step["$ref"].split("/")
        part = resolver[group][name]
        for source in part["sources"] if group == "sets" else part["contexts"][choice.get(name, part["default"])]:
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
    return done


base, dark, cursor = resolve(), resolve(theme="dark"), resolve(pointer="cursor")
for context, tokens in (("dark", dark), ("cursor", cursor)):
    if {name: token["type"] for name, token in tokens.items()} != {name: token["type"] for name, token in base.items()}:
        stop(f"{context} must have the same tokens as the default: {sorted(tokens.keys() ^ base.keys()) or 'a type differs'}")
unlisted = {path.name for path in (root / "tokens").glob("*.tokens.json")} - files
if unlisted:
    stop(f"tokens/design.resolver.json does not list {sorted(unlisted)}")


# ---------- Rules of this guide ----------

for name, token in base.items():
    value = token["value"]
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


def contrast(one, two):
    def luminance(color):
        red, green, blue = (part / 12.92 if part <= 0.04045 else ((part + 0.055) / 1.055) ** 2.4
                            for part in (byte / 255 for byte in rgb(color)))
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue
    low, high = sorted((luminance(one), luminance(two)))
    return (high + 0.05) / (low + 0.05)


needs = [(role, ground, least) for role, least in (("text", 4.5), ("muted", 4.5), ("control", 3), ("focus", 3))
         for ground in ("canvas", "surface", "hover")] + [("on-action", "action", 4.5)]
for theme, tokens in (("light", base), ("dark", dark)):
    for role, ground, least in needs:
        ratio = contrast(tokens[f"color.{role}"]["value"], tokens[f"color.{ground}"]["value"])
        if ratio < least:
            stop(f"{theme}: {role} on {ground} has a contrast of {ratio:.2f}:1 and needs {least}:1")


# ---------- Write the CSS ----------


def variable(name):
    return "--mono-" + re.sub(r"^color\.", "", name).replace(".", "-")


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
            found[name] = value["hex"]
        elif kind == "dimension":
            found[name] = f"{value['value']:g}px"
        elif kind == "fontFamily":
            found[name] = fonts(value)
        elif kind == "typography":
            found[name] = f"{value['fontWeight']:g} {value['fontSize']['value'] / 16:g}rem/{value['lineHeight']:g} var(--mono-font-family)"
        elif kind == "transition":
            wait = f" {value['delay']['value']:g}ms" if value["delay"]["value"] else ""
            found[name] = f"{value['duration']['value']:g}ms {curve(value['timingFunction'])}{wait}"
        else:
            found[name] = f"{value:g}"
    return found


def block(selector, values, query=""):
    lines = [f"{selector} {{", *(f"  {variable(name)}: {value};" for name, value in values.items()), "}"]
    return "\n".join([f"@media {query} {{", *(f"  {line}" for line in lines), "}"] if query else lines)


plain = declare(base)
night = {name: value for name, value in declare(dark).items() if name.startswith("color.")}
smaller = {name: value for name, value in declare(cursor).items() if value != plain[name]}
# Not 0, which would never send the transitionend event that scripts wait for.
still = {name: "1" if name.startswith("scale.") else "1ms" for name in plain
         if name.startswith(("motion.", "scale.")) and name != "motion.fade"}
defined = {variable(name) for name in plain}
css = "\n\n".join([
    f"/*!\n{(root / 'LICENSE').read_text(encoding='utf-8').strip()}\n*/",
    "/* Generated from the tokens in https://github.com/taeyoon0137/design. Override a variable in your own file. */",
    block(':root, [data-mono-theme="light"]', {name: value for name, value in plain.items() if name.startswith("color.")}),
    block(':root:not([data-mono-theme="light"])', night, "(prefers-color-scheme: dark)"),
    block('[data-mono-theme="dark"]', night),
    block(":root", {name: value for name, value in plain.items() if not name.startswith("color.")}),
    block(":root", smaller, "(hover: hover) and (pointer: fine)"),
    block(":root", still, "(prefers-reduced-motion: reduce)"),
]) + "\n"


# ---------- Write DESIGN.md ----------


def quoted(text):
    return json.dumps(text, ensure_ascii=False)


def group(tokens, name):
    return {path[len(name) + 1:]: token for path, token in tokens.items() if path.startswith(f"{name}.")}


head = [
    "---",
    "# Generated by scripts/build.py from tokens/ and src/guide.md in https://github.com/taeyoon0137/design.",
    "# Edit those files, not this one. This format has no place for springs, control sizes and the pressed scale. The text below lists them.",
    "version: alpha",
    f"name: {quoted(resolver['name'])}",
    f"description: {quoted(resolver['description'])}",
    "colors:",
]
for theme, tokens in (("light", base), ("dark", dark)):
    head.append(f"  {theme}:")
    head += [f"    {role}: {quoted(token['value']['hex'])}" for role, token in group(tokens, "color").items()]
    head.append(f"    primary: {quoted(f'{{colors.{theme}.action}}')} # the name other tools look for, the same as action")
head.append("typography:")
for context, tokens in (("touch", base), ("cursor", cursor)):
    head.append(f"  {context}:")
    for role, token in group(tokens, "type").items():
        value = token["value"]
        head += [f"    {role}:", f"      fontFamily: {quoted(fonts(value['fontFamily']))}", f"      fontSize: {value['fontSize']['value']:g}px",
                 f"      fontWeight: {value['fontWeight']:g}", f"      lineHeight: {value['lineHeight']:g} # {value['lineHeight'] * 100:g}%"]
head += ["rounded:", *(f"  {name}: {token['value']['value']:g}px" for name, token in group(base, "radius").items())]
head += ["spacing:", *(f"  {quoted(name)}: {token['value']['value']:g}px" for name, token in group(base, "space").items())]
head.append("motion:")
for name, token in group(base, "motion").items():
    if token["type"] == "transition":
        value = token["value"]
        head += [f"  {name}:", f"    duration: {value['duration']['value']:g}ms", f"    delay: {value['delay']['value']:g}ms",
                 f"    timingFunction: {curve(value['timingFunction'])}"]
head.append("---")


def shown(token):
    """A value as people read it."""
    kind, value = token["type"], token["value"]
    if "percent" in token:
        return f"{token['percent']:g}%"
    if kind == "color":
        return f"`{value['hex']}`"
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
rows = {"color": [], "type": [], "size": [], "motion": []}
for role, token in group(base, "color").items():
    rows["color"].append([f"`{role}`", shown(token), shown(dark[f"color.{role}"]), text(f"color.{role}"), apple(f"color.{role}")])
for role, token in group(base, "type").items():
    value, smaller_size = token["value"], cursor[f"type.{role}"]["value"]["fontSize"]
    weight = f"{value['fontWeight']:g}"
    rows["type"].append([f"`{role}`", f"{value['fontSize']['value']:g} px", f"{smaller_size['value']:g} px", f"{value['lineHeight'] * 100:g}%",
                         f"{regular}, strong {strong}" if weight == regular else weight, text(f"type.{role}"), apple(f"type.{role}")])
for name, token in group(base, "size").items():
    rows["size"].append([f"`{name}`", shown(token), shown(cursor[f"size.{name}"]), text(f"size.{name}")])
for name in dict.fromkeys(path.split(".")[1] for path in base if path.startswith("motion.")):
    token = base.get(f"motion.{name}")
    timing = shown(token) if token else "Spring, response {}, damping {}".format(
        *(shown(base[f"motion.{name}.{part}"]) for part in ("response", "damping")))
    rows["motion"].append([f"`{name}`", timing, text(f"motion.{name}")])
tables = {
    "color": table(["Role", "Light", "Dark", "Use for", "Apple platforms"], rows["color"]),
    "type": table(["Role", "Touch", "Mouse, trackpad", "Line height", "Weight", "Use for", "Apple platforms"], rows["type"]),
    "size": table(["Size", "Touch", "Mouse, trackpad", "Use for"], rows["size"]),
    "motion": table(["Movement", "Timing", "Use for"], rows["motion"]),
}


def fill(match):
    """{{radius.sm}} is a value, {{space}} all values of a group, {{table color}} a table."""
    name = match[1]
    path, _, key = name.rpartition(".")
    if name.startswith("table ") and name[6:] in tables:
        return tables[name[6:]]
    if name in base:
        return shown(base[name])
    if key == "range" and key in base.get(path, {}):
        return "{} to {}%".format(*base[path][key])
    if key == "apple" and path in base:
        return apple(path)
    values = [shown(token).rpartition(" ") for token in group(base, name).values()]
    if values and len({unit for _, _, unit in values}) == 1:
        return f"{', '.join(value for value, _, _ in values)} {values[0][2]}"
    return stop(f"src/guide.md: {match[0]} is neither a token, a group with one unit nor a table")


body = re.sub(r"\{\{(.*?)\}\}", fill, (root / "src/guide.md").read_text(encoding="utf-8"))
design = "\n".join(head) + "\n\n" + body


# ---------- Check the documents ----------

prose = re.sub(r"^```.*?^```$", "", body, flags=re.M | re.S)
titles = re.findall(r"^## (.+)$", prose, re.M)
official = ["Overview", "Colors", "Typography", "Layout", "Elevation & Depth", "Shapes", "Motion & Micro-interaction",
            "Voice & Content Strategy", "Components", "Do's and Don'ts"]
if len(set(titles)) < len(titles):
    stop(f"src/guide.md repeats a section title: {titles}")
if [title for title in titles if title in official] != [title for title in official if title in titles]:
    stop(f"src/guide.md: keep these sections in this order: {', '.join(official)}")
if re.search(r"^```ya?ml", body, re.M):
    stop("src/guide.md: a YAML block would be read as more tokens")
if re.search(r"`@[\w./-]+\.\w+(#[\w-]+)?`", body):
    stop("src/guide.md: a file reference breaks when DESIGN.md is read alone")
anchors = {re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-") for title in re.findall(r"^#+ (.+)$", prose, re.M)}
for name in ("src/guide.md", "README.md", "AGENTS.md", "docs/adoption.md", "docs/workflow.md", "preview/preview.css"):
    source = (root / name).read_text(encoding="utf-8")
    lost = set(re.findall(r"DESIGN\.md#([\w-]+)", source)) | set(re.findall(r"\]\(#([\w-]+)\)", source) if name == "src/guide.md" else [])
    if lost - anchors:
        stop(f"{name} links to sections DESIGN.md does not have: {sorted(lost - anchors)}")
    unknown = set(re.findall(r"--mono-[a-z0-9-]*[a-z0-9]", source)) - defined
    if unknown:
        stop(f"{name} uses variables that no token defines: {sorted(unknown)}")
    if re.search(r"letter-spacing\s*:", source):
        stop(f"{name} sets letter spacing, which the guide leaves to the font")


# ---------- Finish ----------

target = root / "DESIGN.md"
if check:
    if not target.exists() or target.read_bytes() != design.encode("utf-8"):
        stop("DESIGN.md is out of date. Edit tokens/ or src/guide.md, run python3 scripts/build.py and commit the result.")
    print("DESIGN.md matches tokens/ and src/guide.md")
else:
    target.write_bytes(design.encode("utf-8"))
    out = root / "dist/monochrome.css"
    out.parent.mkdir(exist_ok=True)
    out.write_bytes(css.encode("utf-8"))
    digest = hashlib.sha256(css.encode("utf-8")).hexdigest()
    out.with_suffix(".css.sha256").write_bytes(f"{digest}  {out.name}\n".encode("utf-8"))
    print(f"DESIGN.md\n{out.name}  {digest}")
