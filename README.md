# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## GitHub Pages

This site has a static GitHub Pages deployment workflow. In your GitHub repository, open **Settings → Pages → Source → GitHub Actions**. The workflow runs on pushes to `main` or manually from the Actions tab. If your default branch has another name, change the branch in `.github/workflows/github-pages.yml`.

The workflow obtains the repository base path automatically, builds the single-page site into `dist/client`, and deploys those static files. WhatsApp enquiries work without a server; visitors must press Send in WhatsApp. No form submissions are stored and no emails are sent.

To check a project-path build locally:

```sh
GITHUB_PAGES=true PAGES_BASE_PATH=/tekzbyte-learnz/ bun run build
```

Optimized images in `public/media` are intentionally included for GitHub Pages, since that host cannot serve Lovable’s relative CDN asset paths. The Lovable version uses the asset pointers in `src/assets`.
