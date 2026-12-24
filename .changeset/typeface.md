---
bump: minor
---
Get the system font of Apple platforms by name: SF Pro, with Apple SD Gothic Neo for Korean. `--design-font-family` no longer starts with `system-ui`. On other systems, where these fonts are missing, Pretendard stands in for them if it is installed or your page loads it. Otherwise the browser takes its own sans serif. No font file is included. To keep the former font, set `--design-font-family: system-ui, sans-serif` on `:root`.
