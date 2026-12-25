# The figures

The sources of the pictures in guide/figures/ and guide/ko/figures/, and the tools that take them. They show the real controls in dist/, so a change to the controls shows in the pictures.

## Take the pictures again

This needs a Mac with Xcode, for the SF Symbols, and Node and Chrome. Run it at the root of the repository, one folder at a time:

```sh
python3 scripts/build.py
node figures/kit/shoot.mjs arrange
node figures/kit/shoot.mjs arrange --ko
```

Without a name it takes what has changed since the last time on this Mac. Add the name of a figure to take only that one, or `--all`. `--serve` leaves the figures open for a browser. Read what the script says, and look at every picture in light and dark at its full size.

## Change or add a figure

| File | What it holds |
| --- | --- |
| `name.screen.html` | The screen, with only the HTML that a product would use |
| `name.html` | The figure: the screen in an `iframe`, the label, the notes and, in `data-alt`, the words for people who cannot see it |
| `ko.json` | The Korean of every word in the folder. `kit/ko.json` holds what all folders share |

Copy the nearest figure to start. `?touch` in the address gives the screen the values for a finger, `?only=avoid` shows the parts with `data-only="avoid"`, and `data-state="hover"`, `"active"` or `"focus"` brings that state. The script writes the `<picture>` lines to figures/lines/name.md. Copy them to docs/figures/name.md, and write the Korean ones in docs/ko/figures/name.md.

A symbol is an SF Symbol by its name, such as `data-icon="play.fill"`. Add a new name to the list in kit/icons.swift and run `swift kit/icons.swift` in figures/. Never commit the files it draws: Apple allows the symbols in pictures of apps, not to be handed on.

## Pictures from the simulator

device/ holds small apps for what only iOS and iPadOS can show. Their screens are cut into device/img/ and device/img/ko/, so the figures can be taken again without a simulator. To take the screens themselves again, work in device/ and boot one simulator at a time:

1. Build the app with `app/build.sh`. For Korean, first write the apps with `python3 app/ko/make.py`, then use `app/ko/build.sh`.
2. Take the screens into shots/ with `shot.sh`, `still.sh` or `film.sh`, or the ones in app/ko/. Each says at its start how to use it.
3. Cut them with `crops.sh` and `frames.sh`. They need ffmpeg.
