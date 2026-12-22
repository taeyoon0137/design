# Native-first monochrome

Lightweight guidance for personal projects and open-source libraries. Use this as a starting point for the specific task. Keep platform behavior, accessibility settings and the host project's explicit decisions intact.

## Before designing

- Identify the primary action, the information people scan first and the smallest supported window. Inspect a neighboring screen and its existing components.
- If this guide is referenced from another repository, read its pinned revision and local overrides. Check [the latest release](https://github.com/taeyoon0137/design/releases/latest) for changes before proposing an update. Use the [adoption guide](https://github.com/taeyoon0137/design/blob/main/docs/adoption.md). When offline, use the recorded copy and disclose that freshness is unknown.
- For libraries, inherit the host font, foreground and appearance. Expose semantic overrides on the component boundary. Keep global resets out of library styles.

## Hierarchy and layout

Start with one clear title, a short label for the primary action and directly scannable rows. Align labels and values. Group related fields by spacing, separate regions with subtle rules, and reserve shadows for floating menus and popovers. Keep one strong action per region.

Use the 4, 8, 12, 16, 24 and 32 spacing scale where custom layout is needed. Start with 6 and 10 px radii on the web. Prefer native control dimensions on Apple platforms. On wide screens show navigation, list and detail together when useful. On narrow screens preserve the query, selection and scroll position across navigation.

## Color, type and motion

Use canvas, surface and hover for neutral layers. Use text and muted for readable labels. Use line for decoration, control for boundaries and focus for keyboard indication. Pair action with on-action. Reserve accent and status colors for meaning. Always pair status with text or a symbol. Support light and dark modes.

Use system typography and SF Symbols on Apple platforms. On the web use Geist or system fonts and consistent line icons. Reserve monospace for code and aligned values. Respect text scaling, reduced motion, contrast preferences and reduced transparency. Keep materials in navigation chrome and reading surfaces calm.

## Interaction

Prefer system lists, menus, sheets, search, focus restoration and shortcuts. Web components can use shadcn/ui patterns with semantic HTML. Give icon actions accessible names. Make frequent actions reachable by touch and keyboard. Provide a useful next step for empty and failure states.

## Review and feedback

Check the primary task in both themes at narrow and wide widths, with long text and keyboard navigation. Aim for 4.5:1 contrast for normal text and 3:1 for essential control boundaries. Keep visible focus. Report what was actually checked.

When feedback changes a decision, record the observed problem and the smallest useful adjustment. Keep product-specific exceptions in the consuming repository. Propose broadly useful changes upstream with a sanitized example and a verification step. Never publish private project material or silently overwrite local choices.
