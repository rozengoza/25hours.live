# dozfx.com clone

Route map: `https://www.dozfx.com/` -> `src/app/page.tsx` (sections in `src/components/sites/dozfx/`).
Assets: `public/sites/dozfx/` (downloaded by `scripts/download-dozfx.py`). Styles: `src/app/dozfx.css` (source stylesheet, asset URLs rewritten).
Markup: generated from the source HTML by `scripts/dozfx-to-jsx.py`.
Behaviour: source `site.min.js` (WebGL shapes, hero morph, planet, starfield, scroll scenes) loaded from `public/sites/dozfx/site.min.js` via `next/script`.
Other pages (/work, /services, ...) are out of scope and link to the live site.
