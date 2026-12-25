# Hussein Roberts — personal site

Static site for GitHub Pages. No build step: every file is served as is.

## Where things live

| What | File |
|---|---|
| All text and data (ticker, Time management, projects, experience) | `content.js` |
| Page layout, styles, globe, star field | `index.html` |
| Project screenshots | `img/` |
| Club logos (`dsco.png`, `msa.png`, `tie.png`, `bsu.png`) | `img/logos/` |
| Bottom Up demo and its saved reports | `bottom-up/index.html`, `bottom-up/demo-data.js` |
| Pitch Coach demo and its saved notes | `pitch-coach/index.html`, `pitch-coach/demo-data.js` |
| Fragrance Atlas | `fragrance-atlas/index.html` |
| ThermoSafe (team project, HackUMass XIV) | `thermosafe/` |

## Updating

Ask Claude for the change in any chat and name this repository. Claude edits the files, pushes to `main`, and GitHub Pages republishes in about a minute.

To edit by hand: change `content.js`, commit, push.

The footer date updates itself on every deploy.
