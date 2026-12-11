# Claude Skills Hub

A responsive static website to browse, search, preview, and download 500 Claude skills.

## Features
- Search across skill names, titles, and descriptions.
- Filter by 21 categories and sort alphabetically.
- Preview individual `SKILL.md` files.
- Download any individual skill as a ZIP containing all three levels.
- Download 21 category ZIP bundles.
- Download the complete 500-skill library.
- Mobile-responsive design; no build step or framework required.

## Run locally
Use a local HTTP server (do not open `index.html` directly because the catalog is loaded with `fetch`):

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Deploy on GitHub Pages
1. Create a GitHub repository and upload the contents of this folder.
2. Open repository **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`.
4. Save and wait for GitHub Pages to publish.

Alternatively, import the repository into Vercel and deploy as a static site.

## Downloads
- Individual skill ZIPs include `SKILL.md`, `references/`, and `scripts/`.
- Category ZIPs include each skill's `SKILL.md`, `references/`, and `scripts/`.
- The full ZIP includes the complete master library, docs, registry, and scripts.

## Note
The library contains 500 structured starter skills. Review and test them for your workflow. Skills do not bypass Claude token limits.
