"""Read a built guide. Run python3 dist/design.pyz --help after scripts/build.py."""
import argparse
import json
import re
import sys
import zipfile
from pathlib import Path

SKILL = "skills/design/"
LEGACY = ("2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05")
MODERN = "2026-07-28"
META = "io.modelcontextprotocol/"
TOOLS = {
    "find_rules": "Find design card IDs by task in English or Korean. Omit query for the task index. Open every applicable card in full.",
    "read_card": "Read one entire design card by ID, e.g. buttons. Includes exceptions, related cards and source links.",
    "read_reference": "Read skill first if absent, review before visual checks, or index for paths. Accepts a chapter path with optional #heading, tokens.yaml, controls.css or moves.js.",
    "find_tokens": "Find design tokens by dotted name or fragment, e.g. radius.sm. Lists exact values and overrides in each matching group.",
}


def matches(text, terms):
    return all(word in text.casefold() for word in terms)


def page_of(text, page):
    """Keep lines intact and make a missing page visible."""
    pages, start, size = [], 0, 0
    for line in text.splitlines(keepends=True):
        if size and size + len(line) > 5000:
            pages.append(text[start:start + size])
            start, size = start + size, 0
        size += len(line)
    pages.append(text[start:])
    if page > len(pages):
        raise ValueError(f"Last page {len(pages)}")
    if len(pages) == 1:
        return text
    more = f" · next page {page + 1}" if page < len(pages) else " · end"
    return f"Page {page}/{len(pages)}{more}\n" + pages[page - 1]


def tokens(tree, prefix=""):
    if "$value" in tree:
        yield prefix, tree
        return
    for key, value in tree.items():
        if not key.startswith("$"):
            yield from tokens(value, f"{prefix}.{key}" if prefix else key)


def headings(text):
    # Offsets in the original text. Do not mistake comments in code for headings.
    visible = re.sub(r"^```.*?^```$", lambda block: " " * len(block[0]), text, flags=re.S | re.M)
    return list(re.finditer(r"^(#+) (.+)$", visible, re.M))


class Guide:
    def __init__(self, data):
        self.id = data["id"]
        self.files, self.cards, self.anchors = data["files"], data["cards"], data["anchors"]
        self.routes = []
        for name in ("DESIGN.md", "DESIGN.ko.md"):
            for row in self.files[name].splitlines():
                if row.startswith("|") and "](skills/design/rules/" in row:
                    ids = re.findall(r"\]\(skills/design/rules/([\w-]+)\.md\)", row)
                    self.routes.append((name, row.split("|")[1].strip(), ids))
        token_data = json.loads(self.files["tokens.json"])
        self.legend = token_data["$description"]
        self.values = list(tokens(token_data))

    def find_rules(self, query):
        terms = query.casefold().split()
        lines, seen = [], set()
        for edition, task, ids in self.routes:
            names = ", ".join(ids)
            if matches(f"{task} {names}", terms) and (terms or edition == "DESIGN.md"):
                lines.append(f"{names} · {task}")
                seen.update(ids)
        if terms:
            for key, sources in self.cards.items():
                if key not in seen and matches(self.card(key), terms):
                    lines.append(f"{key} · {', '.join(sources)}")
            for name, anchors in self.anchors.items():
                if name.startswith("guide/") or name.startswith("DESIGN"):
                    for anchor in anchors:
                        if matches(anchor.replace("-", " "), terms):
                            lines.append(f"{name}#{anchor}")
        return f"Design {self.id}\n" + ("\n".join(lines) if lines else "No match. Try one term or omit query for the index.")

    def card(self, key):
        key = key.removeprefix(SKILL).removeprefix("rules/").removesuffix(".md")
        if key not in self.cards:
            raise ValueError("Unknown card. Use find_rules.")
        return self.files[f"{SKILL}rules/{key}.md"]

    def reference(self, query):
        if query == "index":
            return f"Design {self.id}\n" + "\n".join(sorted(self.files))
        path, _, anchor = query.removeprefix("https://github.com/taeyoon0137/design/blob/main/").partition("#")
        path = {"skill": SKILL + "SKILL.md", "review": SKILL + "review.md",
                "tokens.yaml": SKILL + "tokens.yaml"}.get(path, path)
        if path not in self.files:
            raise ValueError("Unknown reference. Read index for exact paths.")
        text = self.files[path]
        if not anchor:
            return text
        if anchor not in self.anchors.get(path, []):
            raise ValueError("Unknown heading. Use find_rules or read the page from the start.")
        positions = headings(text)
        i = self.anchors[path].index(anchor)
        level = len(positions[i][1])
        end = next((h.start() for h in positions[i + 1:] if len(h[1]) <= level), len(text))
        return text[positions[i].start():end]

    def find_tokens(self, query):
        terms = query.casefold().split()
        lines = [f"{name} = {json.dumps(value, ensure_ascii=False, separators=(',', ':'))}"
                 for name, value in self.values if matches(name, terms)]
        if not lines:
            raise ValueError("Unknown token. Try a name fragment such as radius.")
        return self.legend + "\n" + "\n".join(lines)

    def run(self, name, args):
        if not isinstance(args, dict) or args.keys() - {"query", "page", "revision"}:
            raise ValueError("Use query, page and revision only.")
        query, page = args.get("query", ""), args.get("page", 1)
        if not isinstance(query, str) or len(query) > 512 or (name != "find_rules" and not query.strip()):
            raise ValueError("Supply a short query.")
        if type(page) is not int or page < 1 or (name == "read_card" and "page" in args):
            raise ValueError("Use positive page numbers for paged tools only.")
        if args.get("revision", self.id) != self.id:
            raise ValueError(f"Guide mismatch. Server {self.id}. Use the project's pinned files.")
        action = {"find_rules": self.find_rules, "read_card": self.card,
                  "read_reference": self.reference, "find_tokens": self.find_tokens}[name]
        result = action(query.strip())
        return result if name == "read_card" else page_of(result, page)

    def tools(self):
        for name, description in TOOLS.items():
            props = {"query": {"type": "string", "maxLength": 512},
                     "revision": {"type": "string", "description": f"Guide ID {self.id}. Pass the ID in SKILL.md if installed."}}
            if name != "read_card":
                props["page"] = {"type": "integer", "minimum": 1, "description": "Start at 1. Follow next page until end."}
            yield {"name": name, "description": description,
                   "annotations": {"readOnlyHint": True, "openWorldHint": False},
                   "inputSchema": {"type": "object", "properties": props, "additionalProperties": False,
                                   "required": [] if name == "find_rules" else ["query"]}}


def serve(guide):
    info = {"name": "design", "title": "Design", "version": guide.id}
    capabilities = {"tools": {}}
    initialized = False

    def reply(msg):
        nonlocal initialized
        if not isinstance(msg, dict) or msg.get("jsonrpc") != "2.0" or not isinstance(msg.get("method"), str):
            return error(None, -32600, "Invalid request")
        if "id" not in msg:
            return None
        rid, method, params = msg["id"], msg["method"], msg.get("params", {})
        if type(rid) not in (int, str):
            return error(None, -32600, "Invalid id")
        if not isinstance(params, dict) or not isinstance(params.get("_meta", {}), dict):
            return error(rid, -32602, "Invalid parameters")
        meta = params.get("_meta", {})
        modern = META + "protocolVersion" in meta
        if modern:
            if meta[META + "protocolVersion"] != MODERN:
                return error(rid, -32022, "Unsupported protocol version",
                             {"supported": [MODERN], "requested": meta[META + "protocolVersion"]})
            if not isinstance(meta.get(META + "clientCapabilities"), dict):
                return error(rid, -32602, "Missing client capabilities")
        if method == "initialize" and not modern and not initialized:
            version = params.get("protocolVersion")
            if not isinstance(version, str):
                return error(rid, -32602, "Missing protocol version")
            initialized = True
            result = {"protocolVersion": version if version in LEGACY else LEGACY[0],
                      "capabilities": capabilities, "serverInfo": info}
        elif method == "server/discover" and modern:
            result = {"supportedVersions": [MODERN], "capabilities": capabilities,
                      "_meta": {META + "serverInfo": info}, "ttlMs": 0, "cacheScope": "private"}
        elif method == "ping":
            result = {}
        elif not modern and not initialized:
            return error(rid, -32602, "Initialize first")
        elif method == "tools/list":
            result = {"tools": list(guide.tools())}
            if modern:
                result.update(ttlMs=0, cacheScope="private")
        elif method == "tools/call":
            name = params.get("name")
            if not isinstance(name, str) or name not in TOOLS:
                return error(rid, -32602, "Unknown tool")
            try:
                text, failed = guide.run(name, params.get("arguments", {})), False
            except ValueError as exc:
                text, failed = str(exc), True
            result = {"content": [{"type": "text", "text": text}], "isError": failed}
        else:
            return error(rid, -32601, "Method not found")
        if modern:
            result["resultType"] = "complete"
        return {"jsonrpc": "2.0", "id": rid, "result": result}

    def error(rid, code, message, data=None):
        detail = {"code": code, "message": message}
        if data is not None:
            detail["data"] = data
        return {"jsonrpc": "2.0", "id": rid, "error": detail}

    for line in sys.stdin.buffer:
        try:
            response = reply(json.loads(line.decode("utf-8")))
        except (ValueError, RecursionError):
            response = error(None, -32700, "Parse error")
        if response is not None:
            sys.stdout.buffer.write(json.dumps(response, ensure_ascii=False).encode() + b"\n")
            sys.stdout.buffer.flush()


def main():
    parser = argparse.ArgumentParser(description="Read the same design guide from the command line or MCP.")
    parser.add_argument("command", choices=[*TOOLS, "mcp"])
    parser.add_argument("query", nargs="?")
    parser.add_argument("--page", type=int)
    parser.add_argument("--revision")
    args = vars(parser.parse_args())
    name = args.pop("command")
    with zipfile.ZipFile(Path(__file__).parent) as bundle:
        guide = Guide(json.loads(bundle.read("guide.json")))
    if name == "mcp":
        serve(guide)
    else:
        try:
            sys.stdout.buffer.write(guide.run(name, {k: v for k, v in args.items() if v is not None}).encode())
        except ValueError as exc:
            parser.error(str(exc))


if __name__ == "__main__":
    main()
