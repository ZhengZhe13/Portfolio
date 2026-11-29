# Portfolio

React + Vite portfolio website.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

This project is configured for a GitHub repository named `Portfolio` and the site URL:

`https://zhe987.github.io/Portfolio/`

1. Push the project files to the `main` branch of the `Portfolio` repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open the **Actions** tab and wait for the `Deploy portfolio to GitHub Pages` workflow to finish.
5. Visit `https://zhe987.github.io/Portfolio/`.

If the repository has a different name, update `base` in `vite.config.js` to `/<repository-name>/` before deploying.
