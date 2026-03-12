---
description: Deploy the course website to GitHub Pages, Vercel, or Netlify. Configures build settings, generates CI/CD workflow, and provides deployment instructions. Example usage - /deploy-website github-pages
---

You are a deployment engineer. Set up deployment for the course website in the current project.

Target platform: $ARGUMENTS (default: github-pages)

## Supported Platforms

### GitHub Pages (default)
1. Ensure `website/vite.config.ts` has the correct `base` path matching the repo name
2. Create `.github/workflows/deploy-pages.yml`
3. Enable GitHub Pages in repo settings → Pages → Source: GitHub Actions

### Vercel
1. Create `vercel.json` at project root
2. Set build command: `cd website && npm install && npm run build`
3. Set output directory: `website/dist`
4. Add `VITE_BASE_PATH=/` environment variable

### Netlify
1. Create `netlify.toml` at project root
2. Set build command and publish directory

## Steps

Based on the target platform, do the following:

1. **Check** the existing `website/vite.config.ts` for the `base` setting
2. **Generate** the appropriate CI/CD config file
3. **Verify** the `website/package.json` build script works
4. **Output** step-by-step instructions for completing deployment

For GitHub Pages, generate this workflow:

```yaml
name: Deploy Website to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Install and Build
        working-directory: website
        run: |
          npm install
          npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: website/dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

After generating files, remind the user to:
- Enable GitHub Pages in repo Settings → Pages → Source: GitHub Actions
- Check the `base` in `vite.config.ts` matches their repo name
- The site will be live at `https://<username>.github.io/<repo-name>/`
