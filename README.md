# Zoth — Build with AI on Your Own Machine (by NullAI)

Unified Zoth product site. Zoth Studio, ZothOS, ZothOS Lite, and ZothNet are one product on this site. Each product page ends with the install: npm or the Studio repo, the ZothOS image build, the Lite source, and the ZothNet source.

## What It Does
- **Unified Product Surface**: One clean interface for browser-local projects (`/projects`), all 88 Zoth local-first tools (`/tools`), autonomous agents & memory (`/agents`), devices & networking (`/devices`), installation (`/get`), and official aperture-Z brand assets (`/brand`).
- **100% Open Access**: Zero paywalls, zero sign-ups, zero tracking. Projects live strictly in browser `localStorage` with live WCAG contrast validation, synced `manifest.json`, and portable `.zoth-project.json` import/export.
- **Universal Search (`⌘K` / `Ctrl+K`)**: Instant keyboard search across all 88 tools and routes.

## Quickstart
```bash
npx @nullaitech/zoth studio
```

The product site in this directory deploys to zoth.tech. `github.com/1nc0gn30/zoth` is the older Modelfile and Debian packaging repo, so do not clone it to run this site.

## Build & Verify
```bash
npm run build
npm test
```

## Deploy
Do not run a bare `netlify deploy` from this folder until `.netlify/state.json` points at the new Zoth site. The CLI walks up to a parent link, and that link is a different project.

```bash
netlify deploy --prod --dir=dist --site=<zoth-site-id>
```

Do not attach this build to the old Studio, ZothOS, Lite, or ZothNet hosts. `github.com/1nc0gn30/zoth` is not this site.

---
Engineered by [Neal Frazier Tech (@1nc0gn30)](https://github.com/1nc0gn30) • [NullAI Platform](https://nullai.tech)
