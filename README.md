# Yu Zhao — Personal research homepage

Bilingual personal website for Yu Zhao: embodied agents, AI for Science, and lab automation, grounded in battery research.

**中文：** https://youngcynicx.github.io/ (also https://youngcynicx.github.io/zh/)  
**English:** https://youngcynicx.github.io/en/

## Edit and preview

Requires Node.js 22 or newer. No third-party packages or install step are needed.

```sh
npm run build
npm run check
npm start
```

Open http://127.0.0.1:4173. Rebuild after editing source files.

- `homepage.html` contains the V4 body. Keep each English and Chinese translation in adjacent `span.en` and `span.cn` elements with no nested spans inside a translation. Images and video are shared by both languages.
- `content.mjs` supplies the public profile, canonical origin, language codes and publication references. `editorial.mjs` provides social preview descriptions. `gallery.mjs` lists the paper figures and sources checked at build time.
- `style.css`: colors, typography, responsive layouts, and print styles.
- `scripts/build.mjs`: semantic HTML, language routes, metadata, sitemap, and static output.
- `assets/`: supplied portrait and project workflow illustrations.
- `app.js` controls the responsive portrait, vial diagram, research index, simulation player, planning chart and publication viewer. Each language is a static document. The language link keeps the current section when JavaScript is available.

## Deployment

The GitHub Actions workflow builds and checks the site, then deploys `dist/` to GitHub Pages on every push to `main`. In repository Settings → Pages, select **GitHub Actions** as the publishing source.

If moving to another account or a custom domain, update `profile.origin` in `content.mjs` before building. For a project subpath, also update canonical URLs and language routes. This repository targets an account-level GitHub Pages site.

## Editorial scope

The homepage starts with a personal introduction, then covers lab robotics and scientific agents, wet-lab research, publications, education, activities, honors and contact. ChemClaw Harness shows a MuJoCo simulation. The published demo is a wet-lab prototype; ChemClaw-Lab and ChemClaw Max are separately linked software repositories.

Public source links:

- [ChemClaw-Lab](https://github.com/joeyzyum-dev/ChemClaw-Lab)
- [ChemClaw Max](https://github.com/youngcynicx/chemclaw-max)
- [Auto-DFT](https://github.com/youngcynicx/Auto-DFT)
- [Auto-Modeling](https://github.com/youngcynicx/auto-modeling)
- [Energy Storage Materials article](https://doi.org/10.1016/j.ensm.2026.105323)
- [Advanced Energy Materials article](https://doi.org/10.1002/aenm.202501152)
- [Nano Letters article](https://doi.org/10.1021/acs.nanolett.5c00473)

The Nano Letters title follows the publisher’s final title. Other biographical content is selected from the owner’s supplied CV and presentation. The homepage links to owner-approved Chinese and English CV PDFs. Private application materials and original source documents unrelated to this release are not part of this repository.

Portrait and project illustrations are from the owner’s supplied materials; they are not a general-purpose asset library.

## Figures and CVs

The revised site has a portrait-led bilingual homepage, an Energy Storage Materials spotlight, a compact expandable set of paper figures, and selected honors checked against supplied records where available. Use `homepage.html` to edit visible text, credits and honors. The ESM graphical abstract was supplied by co-author Yu Zhao. The AEM image is Figure 1 from the open-access article (Creative Commons Attribution), extracted directly from the supplied PDF. The JMCA and Joule figures were supplied by co-author Yu Zhao.

The current Chinese PDF is the owner-supplied original, and the English PDF is a translation of the same version. Both are published as provided or approved by the owner. Replace the two PDFs directly for future revisions; the historical CV generator does not reproduce this release.

