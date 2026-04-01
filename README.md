# RouteLens Demo

Focused static demo for one route inspection use case in municipal waste collection.

## What this demo shows

- one planned route
- one actual driven route
- one blocked segment
- one legal detour
- one missed mandatory alley pickup

The point of the demo is simple: plain GPS replay looks almost normal, but checkpoint-aware route inspection proves that one required service point was never covered.

## Why this is easy to host on Vercel

- static files only
- no build step
- no server runtime
- no environment variables

Push the repo to GitHub and import it into Vercel. It will deploy as a static site without extra setup.

## Local preview

Use any static file server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Files

- `index.html` - focused single-page layout
- `styles.css` - polished UI and map styling
- `app.js` - use case data, map rendering, and mode switching
- `vercel.json` - minimal Vercel config
