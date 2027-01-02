# FFFFysics

> Chasing **Flow, Flux, Field, and Force** — toward electromagnetic space propulsion.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logo/SVG/FFFFysics_logo_white.svg">
    <img src="logo/SVG/FFFFysics_logo_color.svg" alt="FFFFysics" width="420">
  </picture>
</p>

A static research and knowledge archive at the intersection of continuum mechanics and plasma physics.

## The home figure

The home page draws one closed-form layer at a time, chosen with the words
beside the name. A cylinder of radius `a` carries a current in a uniform stream `U`; the
small ring that follows the pointer is a second wire and a free vortex. In Flux the
ring stays in place and the pointer moves the surface. Clicking the figure reverses the
ring; a tap in Flux only moves the surface.

| Tab | What is drawn |
|---|---|
| Flow | Contours of the streamfunction: uniform stream, doublet, and a vortex with its Milne–Thomson images, so `r = a` stays an exact streamline. Even steps in `ψ` make line density proportional to speed; only the ten lines around the cylinder are drawn. |
| Flux | Field lines of the two currents, at even steps of flux, and a surface that follows the pointer. The lines that pass through the surface are cyan, and the value is the net flux: the difference of `ψ_B` between its two ends. |
| Field | `B = ∇ψ_B × ẑ` on a lattice, where it exceeds about half of `B₀`. |
| Force | Only two thin wires and the force on each. The arrow length is proportional to `I₁I₂/d`, so it doubles when the distance halves. Parallel currents attract, opposite currents repel. |

`B₀` is the field on the cylinder surface. Motion stops when the system asks for
reduced motion.

## Light and dark

The page follows the system setting. Light and Dark at the bottom of the sidebar override
it, and the choice is kept in the browser. Choosing the same as the system follows the
system again. Printing is always black on white.

Every colour is a CSS variable at the top of `index.html`: the light values in `:root`, the
dark ones in `:root[data-theme=dark]`. SVG figures use the variables directly, and canvas
figures read them with `theme.color('ink')` and redraw on the `themechange` event. A caption
that names the ink uses `inkWord('Black','White')`.

## Repository structure

```text
FFFFysics.github.io/
├── index.html
├── sample-knowledge.json
├── README.md
├── journal/
│   ├── <slug>.ko.html
│   ├── <slug>.en.html
│   └── zonal-flow.json
├── logo/            vector logo, icons and favicon set (see logo/README.md)
└── assets/
    ├── ffffysics-mark.png
    └── ffffysics-lockup.png
```

`assets` is a **folder inside the `main` branch**, not a separate branch.

## Journal

Each entry has two HTML fragments, `journal/<slug>.ko.html` and `journal/<slug>.en.html`.
Keep the same sequence of top-level blocks in both, because the language switch uses it to
hold the reader at the same paragraph. To add an entry, create both files and put its slug
and its Korean and English title, summary, topic, and date at the top of the `JOURNAL` list
in `index.html`. Its address is `https://ffffysics.github.io/#journal/<slug>/ko` or `/en`;
without a language, the reader's last choice or browser language decides. An element
with `data-figure="name"` is drawn by the function of that name in `FIGURES`. The two plasma
figures read `journal/zonal-flow.json`, which holds precomputed simulation results.

## Knowledge archive

- Notes and epistemic relations: `direct`, `analogy`, `hypothesis`, `rejected`
- First visit: loads `sample-knowledge.json`
- Later edits: the browser copy in `localStorage` takes priority
- Backup: use **export**
- Restore: use **import**
- Publish: use **publish** (commits `sample-knowledge.json` straight to this repository)

## Publish from the browser

GitHub Pages is static hosting, so the page has no server of its own. The **publish**
button therefore talks to the GitHub Contents API directly from the browser: it reads the
current `sample-knowledge.json`, commits the archive over it, and GitHub Pages redeploys
on its own.

Authentication is a fine-grained personal access token that you supply once:

1. Create one at <https://github.com/settings/personal-access-tokens/new>.
2. **Repository access** → *Only select repositories* → `FFFFysics.github.io`.
3. **Permissions** → *Repository permissions* → **Contents: Read and write**.
4. Paste it into the publish dialog and choose whether to keep it.

The token is held in `localStorage` under `ffp-gh` (or only in the tab, if you pick
*this tab only*) and is sent to `api.github.com` and nowhere else. It is a credential in
a browser, so it is worth keeping short-lived and single-repository, and `forget token`
in the dialog clears it. Do not enter a token on a machine you do not control — anyone
with access to that browser profile can read it.

Export/import still work unchanged for offline backups and for moving an archive between
browsers.

## Deploy through GitHub web

1. Open the repository and select the `main` branch.
2. Upload `index.html`, `sample-knowledge.json`, and `README.md` to the repository root.
3. Choose **Add file → Create new file** and enter `assets/README.md` once if the folder does not exist.
4. Open the new `assets` folder and upload `ffffysics-mark.svg` and `ffffysics-lockup.png`.
5. Commit all changes directly to `main`.
6. In **Settings → Pages**, publish from `main` and `/ (root)`.

## Public links

- GitHub: https://github.com/FFFFysics/FFFFysics.github.io
- Email: iron7344@gmail.com

## Local preview

Serving through a small local web server allows `sample-knowledge.json` to load exactly as it does on GitHub Pages:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.
