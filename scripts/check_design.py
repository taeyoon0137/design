"""Compare the release's MCP and CLI output to the files readers actually get."""
import json
import re
import subprocess
import sys
from pathlib import Path

cli = [sys.executable, "-I", "dist/design.pyz"]
skill = Path("skills/design")
revision = re.search(r"Guide ID `(\w+)`", (skill / "SKILL.md").read_text(encoding="utf-8"))[1]
server = subprocess.Popen([*cli, "mcp"], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
seq = 0


def rpc(method, **params):
    global seq
    seq += 1
    msg = {"jsonrpc": "2.0", "id": seq, "method": method, "params": params}
    server.stdin.write(json.dumps(msg).encode() + b"\n")
    server.stdin.flush()
    response = json.loads(server.stdout.readline())
    assert response["id"] == seq and "result" in response, response.get("error")
    return response["result"]


def read(name, query, **options):
    result = rpc("tools/call", name=name, arguments=dict(query=query, revision=revision, **options))
    assert not result["isError"], (name, query, result["content"][0]["text"])
    return result["content"][0]["text"]


try:
    init = rpc("initialize", protocolVersion="2025-11-25", capabilities={}, clientInfo={"name": "check", "version": "1"})
    assert init["serverInfo"] == {"name": "design", "title": "Design", "version": revision}
    server.stdin.write(b'{"jsonrpc":"2.0","method":"notifications/initialized"}\n')
    tools = rpc("tools/list")["tools"]
    assert all(t["annotations"]["readOnlyHint"] for t in tools)
    assert {t["name"] for t in tools} == {"find_rules", "read_card", "read_reference", "find_tokens"}
    index = {key for row in read("find_rules", "").splitlines()[1:] for key in row.split(" · ")[0].split(", ")}
    cards = list((skill / "rules").glob("*.md"))
    assert index == {card.stem for card in cards}
    for card in cards:
        assert read("read_card", card.stem).encode() == card.read_bytes(), card
    refs = [*Path(".").glob("DESIGN*.md"), *Path("guide").rglob("*.md"), skill / "SKILL.md",
            skill / "review.md", skill / "tokens.yaml"]
    perspective = skill.parent / "user-perspective/SKILL.md"
    refs.append(perspective)
    assert perspective.read_text(encoding="utf-8").split("\n---\n", 1)[1] == read("read_card", "user-perspective")
    assert "user-perspective" in read("find_rules", "사용자")
    files = {str(path): path for path in refs}
    files.update({name: Path("dist") / name for name in ("tokens.json", "tokens.css", "controls.css", "moves.js")})
    assert set(read("read_reference", "index").splitlines()[1:]) == {*files, *map(str, cards)}
    for key, path in files.items():
        text = read("read_reference", key)
        if text.startswith("Page "):
            label, text = text.split("\n", 1)
            pages = int(label.split("/")[1].split()[0])
            for page in range(2, pages + 1):
                more = read("read_reference", key, page=page)
                assert more.startswith(f"Page {page}/{pages} ")
                text += more.split("\n", 1)[1]
        assert text.encode() == path.read_bytes(), key
    assert "search" in read("find_rules", "검색")
    assert read("read_reference", "guide/search.md#the-moments-of-a-search").startswith("## ")
    assert "cursor.radius.sm" in read("find_tokens", "radius.sm")
    for args in ({"query": "../LICENSE"}, {"query": "skill", "revision": "other"}, {"query": "review", "page": 0}):
        assert rpc("tools/call", name="read_reference", arguments=args)["isError"]
    meta = {"io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}}
    discovery = rpc("server/discover", _meta=meta)
    assert discovery["resultType"] == "complete" and "2026-07-28" in discovery["supportedVersions"]
    assert rpc("tools/list", _meta=meta)["resultType"] == "complete"
    result = rpc("tools/call", _meta=meta, name="read_card", arguments={"query": "search"})
    assert result["resultType"] == "complete" and not result["isError"]
    for tool, query in [("find_rules", "검색"), ("read_card", "search"), ("read_reference", "review"), ("find_tokens", "radius.sm")]:
        assert subprocess.check_output([*cli, tool, query, "--revision", revision]) == read(tool, query).encode()
    print(f"Design {revision}: {len(cards)} cards and {len(files)} references match byte for byte. MCP and CLI agree.")
finally:
    server.stdin.close()
    server.wait(timeout=5)
