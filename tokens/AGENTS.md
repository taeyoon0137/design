# Changing a token

- The files follow [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/). design.resolver.json lists them. Five choices change values: `theme` (light, dark), `gray` (blue, neutral), `pointer` (touch, cursor), `screen` (working, reading) and `contrast` (normal, more). The two files of a theme or a pointer hold the same names. The files for more contrast and for reading hold only what may change.
- A token becomes the CSS variable of the same path: `space.1` is `--design-space-1`. Colors drop the first word: `color.canvas` is `--design-canvas`. The `response` and `damping` of a spring become one variable. `measure` is a number that becomes `em`, a unit the format does not have. `size.symbol` becomes `rem`, so a symbol grows with the text beside it. Text sizes, line heights and letter spacing get no variable, because screens use the roles in `type`.
- `$value` holds what every tool can read. What the format has no place for goes under `$extensions`: a line height is managed as `percent` 150 next to the `$value` 1.5. Change both. The build fails when they differ or leave their `range`.
- `$description` is printed as the "Use for" column of the tables in the chapters. Add the Korean of a new one to docs/ko/words.json.

## Grays

- Use the fixed steps from 000 to 100 in increments of five. Only the cool palette adds 002, 007, 086 and 092 for adjacent surfaces. Use the formula in docs/guide/color.md. Choose an existing pair instead of adding steps to hit a threshold. A theme role points to a step such as `{gray.060}`. Use `level` for steps that differ between families. A component points to a role such as `{color.text}`.
- If you change a step, keep the green of both palettes the same, and draw the whole row again to see whether the distances still look even.
- Write literal translucent grays without a hue. The build gives them the hue that the palette has at the lightness people see. White and black get no hue.
- Give a palette alias an `opacity` from 0 to 1 in the extension to keep its RGB on every ground. A literal translucent gray gets a form for each ground, such as `--design-disabled-on-surface`. Where more contrast makes it solid, the build gives every form that solid color.
- In src/controls.css, a picture that needs a gray writes `{control}` for the token.
