# Adopt the guide in another repository

A personal project or an open-source library takes only the parts it needs. It is enough to refer to the guide. The CSS and the tools are optional.

The guide has an entry, [DESIGN.md](../DESIGN.md), and two forms. The entry holds the order of work, the rules for every screen and the final check, and says which card to open. The [skill](../skills/design/SKILL.md) gives agents the order of work, cards for each task and [review instructions](../skills/design/review.md). [guide/](../guide) has the chapters with reasons, sources and pictures, for people. The entry links to them by relative paths, so take all of them from the same tag and keep the folders as they are.

When you copy the guide or the CSS and pass it on, keep the [MIT notice](../LICENSE) of the same tag with it.

## The first time

1. Choose a tag among the [releases](https://github.com/taeyoon0137/design/releases), and read its `DESIGN.md` and the chapters you need. In the design document of the other repository, write down the address and the tag, what the guide applies to, and the rules you do not follow, with the reason. If you only link to the guide, give the agent the address of that tag’s `DESIGN.md`.
2. To work offline, unpack `guide.zip` from the release into `docs/upstream/design/`. It holds `DESIGN.md`, `skills/`, `guide/`, the Korean edition and `LICENSE`, with relative links intact. Keep exceptions in the project’s own `DESIGN.md`.
3. For a project skill, unpack the same release’s `skill.tar.gz` in `.agents/skills` for Codex or `.claude/skills` for Claude Code. Only after checking that `design/SKILL.md` and `user-perspective/SKILL.md` exist there, add the [matching instructions](agents.md#keep-it-in-the-project) to `AGENTS.md` or `CLAUDE.md`. The copy under `docs/upstream/` has a different path.
4. On the web, take `tokens.css` from the same release and override it in a separate style file. If the project has no components yet, take `controls.css` and `moves.js` too. `check.mjs` also works for screens that do not use these components, and the plan of a screen applies to apps that do not use the web files. A component library offers the loading of global tokens as an explicit entry point, so that its host can choose.

## shadcn/ui

Put this mapping after the `:root` and `.dark` blocks that shadcn/ui made. Keep all three selectors. Without `[data-design-theme]`, an area with its own theme keeps the colors outside it. Without `[data-design-on]`, a see-through gray on a gray surface keeps the color made for a white background.

```css
:root, [data-design-theme], [data-design-on] {
  --background: var(--design-canvas); --foreground: var(--design-text);
  --card: var(--design-canvas); --card-foreground: var(--design-text);
  --popover: var(--design-floating); --popover-foreground: var(--design-text);
  --primary: var(--design-action); --primary-foreground: var(--design-on-action);
  --secondary: var(--design-fill); --secondary-foreground: var(--design-text);
  --muted: var(--design-surface); --muted-foreground: var(--design-muted);
  --accent: var(--design-hover); --accent-foreground: var(--design-text);
  --destructive: var(--design-alert);
  --border: var(--design-line); --input: var(--design-control); --ring: var(--design-focus);
}
```

Map `--sidebar-*` to the same roles. Give `outline` buttons an edge in `control`. `--input` above is the color of that edge. A field has no edge: fill it with `fill` and put its name above it. Add an edge in `alert` when it has an error, and one in `control` when more contrast is on. Give dialogs and sheets the background `floating`, and the overlay behind them `shade`. Set `data-design-on="floating"` on dialogs, sheets and menus, and `data-design-on="surface"` on areas that lie on `surface`, such as a sidebar. Only then do `fill` and `hover` on them look like [the same set as the other grays](../guide/color.md#two-palettes-of-gray). If you change the theme with the class `.dark`, also change `data-design-theme` on the same element to `light` or `dark`.

## Find and take an update

Watch → Custom → Releases on GitHub notifies you. With the GitHub CLI installed, the commands below download the new files into a temporary folder. They change no file of the project.

```sh
repo=taeyoon0137/design
tag=$(gh release view -R "$repo" --json tagName --jq .tagName)
tmp=$(mktemp -d)
gh release download "$tag" -R "$repo" -D "$tmp"
(cd "$tmp" && shasum -a 256 -c *.sha256)
printf '%s %s\n' "$tag" "$tmp"
```

- Compare the old and the new tag with GitHub Compare. With a local copy, unpack the new one with `unzip -q "$tmp/guide.zip" -d "$tmp/guide"` and compare all chapters at once with `git diff --no-index docs/upstream/design "$tmp/guide"`. Exit code 1 is normal when there are differences.
- Coming from a tag where the guide was one file, change links to the old section titles of `DESIGN.md` into [the names of the chapters](../guide). Replace a local copy as a whole folder, not one file of it.
- Update both skill folders together, including `rules/` and `review.md`. If you had just one file, [install the folder](agents.md#add-the-skill) from the chosen release and replace the [project instructions for the skill](agents.md#keep-it-in-the-project). The chapters in `guide/` stay where they were.
- For each changed rule, decide to adopt it, to wait or to keep a local exception. If you edited the old copy directly, first extract what differs from the shared text. The focus color of a host, for example, stays in its own CSS.
- Once you know what to adopt, review the copy of the text, the files in use, the tag you refer to and the notes on exceptions as one change. If you only link to the guide, change just the link and those notes.
- Check a light and a dark screen, a small window and keyboard focus. If something breaks, go back to the previous tag and files together. If you cannot get the latest version, use the copy you have and say what you could not check.

## Send feedback

An adjustment that only one screen needs stays in the project. Propose an improvement that helps in several places as an [issue in the shared repository](https://github.com/taeyoon0137/design/issues/new) or a pull request. Remove personal data and the names of internal projects before you publish it.

| Write down | Example |
| --- | --- |
| The base and the situation | The tag in use, larger text in a narrow window |
| What you saw | A long name pushes the button of its row away |
| What you propose | Let the name wrap and reserve room for the button |
| How you checked it | Again with a long Korean name and with the keyboard |

When the shared repository accepts it, the guide and its example change together, and the release notes state the effect and how to migrate. Projects that follow the guide decide again at their next update whether to adopt it.
