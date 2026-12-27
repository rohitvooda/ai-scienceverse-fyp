# Deployment Guide — AI ScienceVerse

AI ScienceVerse is configured for **zero-config static deployment** on Vercel directly from GitHub.

## Production Environment
- **Repository:** https://github.com/rohitvooda/ai-scienceverse-fyp
- **Production Branch:** `main`
- **Live URL:** https://ai-scienceverse-fyp.vercel.app
- **Build Command:** `next build`
- **Output Directory:** `out` (configured via `output: "export"` in `next.config.ts`)
- **Environment Variables Required:** None

## Local Verification Before Deploying

```bash
npm install
npm run build
```

Verify that all 6 routes prerender cleanly:
- `/`
- `/cell-explorer`
- `/physics-lab`
- `/ds-visualizer`
- `/study-hub`
- `/dashboard`

## Automatic Redeployment Workflow

1. Make changes locally and verify with `npm run build`.
2. Commit and push to `main`:
   ```bash
   git add -A
   git commit -m "Describe your update"
   git push origin main
   ```
3. Vercel automatically detects the push, builds the static bundle, and publishes to `https://ai-scienceverse-fyp.vercel.app`.
