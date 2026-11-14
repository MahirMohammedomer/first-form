# Real screenshots go here

Drop a screenshot of a client site named after its project id:

```
shots-src/attikem.png     → public/shots/attikem-card.webp + attikem-tall.webp
shots-src/galaxy.png      → public/shots/galaxy-card.webp  + galaxy-tall.webp
```

Accepted: `.png`, `.jpg`, `.jpeg`, `.webp`. Then run:

```bash
npm run shots
```

The script crops to 16:10 (cards, work page) and 4:5 (home carousel), compresses
each to WebP (~10–20 kB) and writes them to `public/shots/`. Projects without a
source image keep their generated branded poster.

No third-party screenshot service is used at runtime — the pictures are served
from the site itself.
