# RouteLens Demo

RouteLens is a polished static demo for the route inspection problem in municipal waste collection.

It shows:

- a route map for garbage trucks
- mandatory checkpoints and missed service points
- route deviation and blocked segments
- a clean dashboard that looks like a ready application instead of a wireframe

## Why this repo is easy to host on Vercel

- No framework lock-in
- No build step
- No server runtime
- No environment variables
- Static assets only

Push the repo to GitHub and import it into Vercel. It will deploy as a static site without extra configuration.

## Local preview

Any static file server works. For example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Files

- `index.html` - application shell
- `styles.css` - visual system and responsive layout
- `app.js` - route data and interactive dashboard logic
- `vercel.json` - minimal Vercel config

## Demo intent

The default selected route is intentionally problematic:

- one blocked street
- one missed mandatory checkpoint
- visible deviation from the planned route

This makes the use case immediately clear in a product demo, investor walkthrough, or internal stakeholder review.
