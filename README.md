# 45 Degrees — Website

Static, dependency-free build of the 45 Degrees site from the Figma file "[i] 45 Degree Digital Design".

**Start with [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).** It holds the brand foundations, token pipeline, components, UX/accessibility standards, governance and open decisions.

## Pages

| File | Page |
|---|---|
| `index.html` | Preview hub + system at a glance |
| `about.html` | About |
| `news.html` | News / Institute |
| `publication.html` | Publication (white paper) template |

## Run locally

No build step is needed for the pages. Serve the folder so relative paths resolve:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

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
