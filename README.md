# 45 Degrees — Website

Static build (no build step) of the 45 Degrees site from the Figma file "[i] 45 Degree Digital Design".

**Start with [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).** It holds the brand foundations, token pipeline, components, UX/accessibility standards, governance and open decisions.

## Pages

| File | Page |
|---|---|
| `index.html` | Site root: sends visitors to About (the default page for now) |
| `about.html` | About |
| `news.html` | News / Institute |
| `publication.html` | Publication (white paper) template |
| `preview.html` | Preview hub + system at a glance (not linked from the site) |

## Run locally

No build step is needed for the pages. Serve the folder so relative paths resolve:

```sh
python3 -m http.server 8000
# open http://localhost:8000 (opens About; the preview hub is /preview.html)
```

## Runtime dependencies

- [Lenis](https://github.com/darkroomengineering/lenis) 1.3.32 for smooth scrolling, from jsDelivr with an integrity hash. To upgrade it, change the version and the `integrity` hash in all four pages together. See DESIGN-SYSTEM.md §4.
- Geist Mono from Google Fonts.

## Tokens

`css/tokens.css` is generated from Figma variables. Don't edit it by hand.

```sh
# after re-exporting tokens/figma-variables.json from Figma
python3 scripts/build-tokens.py
```

## Contributing

Follow DESIGN-SYSTEM.md §9 (Governance) and §10 (Definition of done). In short:
- tokens only: no raw colours, sizes or spacing in `components.css` / `layouts.css`
- every change to the system gets a line in the DESIGN-SYSTEM.md changelog
