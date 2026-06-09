# Lauren Becker DDS — Original Website Content Export

This repository contains the extracted original Lauren Becker DDS website content and assets used as source material for rebuild work.

It is intended as a shareable source-content archive, not the Divi 4 or Divi 5 rebuild site.

## What is included

- `src/generated/` — mirrored/generated HTML fragments from the original site pages.
- `src/pages/` — Astro page wrappers/routes used to preserve the original page inventory.
- `public/` — copied public assets, images, CSS, icons, WEO/static files.
- `schemaTypes/`, `sanity/`, `sanity.config.ts` — structured content/CMS model references from the extraction build.
- `SITE-STRUCTURE.md` — human-readable site map, content inventory, practice details, routes and content model notes.
- `package.json`, `astro.config.mjs`, config files — local build scaffold used to inspect/render the content.

## What is deliberately not included

- WordPress/Divi 4 rebuild files.
- WordPress/Divi 5 rebuild files.
- `node_modules/`.
- Git history from the local working folder.
- Build cache folders.

## Local use

```bash
npm install
npm run build
npm run dev
```

## Source paths on Jason's machine

Original local extraction folder:

`/Users/jasonsibley/clawd-shared/clients/marketly/pilot-lauren-becker`

Additional static rendered snapshot found at:

`/Users/jasonsibley/clawd-shared/clients/marketly/sanity-cms-site/dist-lauren-becker`
