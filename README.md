
# Shubham Portfolio

A modern personal portfolio built with Angular 21, TypeScript, SCSS, Signals, standalone components, and route-based reusable sections.

This portfolio showcases my frontend development experience, technical skills, selected projects, professional background, and contact details.

## Live Sections

- Home
- About
- Skills
- Experience
- Projects
- Contact

The same section components are reused in two ways:

- As part of the Home landing page
- As separate routed pages

Example:

```text
/           → Hero + About + Skills + Experience + Projects + Contact
/about      → About page
/skills     → Skills page
/experience → Experience page
/projects   → Projects page
/contact    → Contact page
````

## Tech Stack

* Angular 21
* TypeScript
* SCSS
* Angular Signals
* Standalone Components
* Angular Router
* OnPush Change Detection
* Native Angular Control Flow
* BEM-based SCSS
* Responsive UI
* GitHub Pages ready

## Features

* Modern Angular 21 project setup
* Standalone components
* Route-based feature structure
* Reusable portfolio sections
* Fixed header and footer layout
* Internal scroll container
* Smooth one-page navigation on Home
* Active section highlighting
* Scroll-to-top button
* Scroll reveal animations
* SEO meta tags
* Open Graph and Twitter preview image
* Custom favicon and app icons
* Responsive layout for mobile, tablet, and desktop
* Clean SCSS architecture with global design tokens

## Folder Structure

```text
src/
├── app/
│   ├── core/
│   │   ├── constants/
│   │   └── directives/
│   ├── features/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── home/
│   │   ├── projects/
│   │   └── skills/
│   ├── layout/
│   │   ├── footer/
│   │   ├── header/
│   │   └── shell/
│   ├── models/
│   ├── services/
│   └── shared/
├── styles/
│   ├── abstracts/
│   ├── animations/
│   ├── base/
│   ├── components/
│   ├── overrides/
│   └── vendors/
└── styles.scss

public/
├── assets/
│   ├── documents/
│   └── images/
└── favicon.ico
```

## Main Pages

### Home

The Home page works as a complete landing page and reuses all major sections:

```text
Hero → About → Skills → Experience → Projects → Contact
```

### About

Highlights professional summary, frontend focus, project exposure, and working approach.

### Skills

Shows frontend core skills, Angular ecosystem, UI development, API handling, tools, and current learning areas.

### Experience

Displays professional experience, responsibilities, technologies, and enterprise frontend exposure.

### Projects

Showcases selected work including:

* Studioforce
* AI-Assisted SW
* MBD - Model-Based Design
* Angular Portfolio

### Contact

Includes email, LinkedIn, GitHub, location, and availability details.

## Local Setup

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npx ng serve
```

Open:

```text
http://localhost:4200
```

Build production version:

```bash
npx ng build
```

## Cloudflare Workers deployment

The Cloudflare deployment publishes the optimized portfolio as static assets on Workers. Angular builds to `dist/shubham-portfolio/browser` with a root base path. Workers Static Assets serves existing files directly. The small Worker entry point serves `index.html` for browser navigation requests so Angular can resolve client routes; requests for missing files and non-navigation paths retain the asset binding's 404 response.

### Local setup and preview

Use the Node version in `.nvmrc` (`22.22.3`) and the npm version declared by `package.json` (`npm@11.14.1`):

```bash
nvm install 22.22.3
nvm use 22.22.3
npm install --global npm@11.14.1
npm ci
npm start
```

Build and validate the Cloudflare artifact:

```bash
npm run build
npm run build:cloudflare
npm run verify:cloudflare
```

Run the app in Wrangler locally at `http://localhost:8787`:

```bash
npm run preview:cloudflare
```

> **Real deployment warning:** The following command publishes to the separate preview Worker (`shubham-portfolio-preview` via `wrangler.preview.jsonc`) and does not update production:
>
> ```bash
> npm run deploy:cloudflare:preview
> ```

### Production setup and deployment

1. Sign in to Cloudflare and confirm the account where the Worker should live. Wrangler creates the Worker named `shubham-portfolio` on its first deployment.
2. Create a Cloudflare API token from the **Edit Cloudflare Workers** template and scope it to only the intended account.
3. In GitHub repository **Settings → Secrets and variables → Actions**, add:
   - `CLOUDFLARE_ACCOUNT_ID` — the target Cloudflare account ID.
   - `CLOUDFLARE_API_TOKEN` — the scoped API token.
4. Push to `master` to run the `validate` job (tests, build, and `verify:cloudflare`) and then trigger the `deploy` job. A manual `workflow_dispatch` also requires checking **Confirm deployment to Cloudflare production** and selecting `master`.

The workflow separates `validate` from `deploy`, limiting `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` to the `deploy` job under the `cloudflare-production` GitHub environment. Configure **Required reviewers** on `cloudflare-production` (subject to GitHub plan/repository visibility rules) if a push to `master` should pause for human approval before deploying; without required reviewers, pushes to `master` deploy automatically once secrets are set.

> **Real deployment warning:** Local production deployment (after `npm exec -- wrangler login`) publishes directly to the production Worker (`shubham-portfolio`):
>
> ```bash
> npm run deploy:cloudflare
> ```
>
> The GitHub Actions workflow is the recommended production path because it runs tests and artifact validation first.

### GitHub Pages compatibility

The existing Pages workflow remains separate and unchanged. Its build command is also available locally:

```bash
npm run build:github-pages
```

It uses `/shubham-portfolio/`; Cloudflare uses `/`.

### Rollback and recovery

- **Identify a known-good version:** List recent deployments in the Cloudflare Dashboard (**Workers & Pages → shubham-portfolio → Deployments**) or run `npx wrangler deployments list --config wrangler.jsonc`.
- **Roll back:** Select the previous successful version in the Cloudflare Dashboard or run `npx wrangler rollback --config wrangler.jsonc` (real deployment action). Rollback restores the prior Worker code and static assets while preserving existing custom-domain routes.
- **Validate restored version:** Verify `/`, nested routes (e.g. `/projects`), theme switching, and `/assets/documents/Shubham_Deshmukh_Resume.pdf` (`application/pdf`).
- **First-deployment failure:** If the very first Cloudflare deployment fails, no prior Cloudflare Worker version exists to roll back to; fix the issue on `master` and re-run the workflow. GitHub Pages remains an independent fallback prior to DNS/custom-domain cutover.
- **Do not use `shubham-portfolio-preview` for production recovery.**

### Verification status and current limitations

- **Browser verification:** Verified interactively against local `wrangler dev` (`http://127.0.0.1:8787`) for routing, back/forward navigation, page titles, light/dark/system themes, reload persistence, resume PDF delivery, static assets, console/network cleanliness, and `375x812` mobile layout.
- **Limitations:** No real Cloudflare deployment has been performed yet; local Windows verification ran on Node `v24.22.1` / npm `12.2.3` rather than CI's pinned `22.22.3` / `11.14.1`; Google Fonts remains an external runtime stylesheet (font inlining is disabled in `angular.json`); and remaining `npm audit` advisories are dev/build-only (`@angular/cli` / `@angular/build` requiring an Angular 22 major upgrade).

## Assets

Resume file should be placed here:

```text
public/assets/documents/shubham-deshmukh-resume.pdf
```

SEO preview and icons should be placed here:

```text
public/favicon.ico
public/assets/images/portfolio-preview.png
public/assets/images/favicon-32x32.png
public/assets/images/icon-192.png
public/assets/images/icon-512.png
public/assets/images/apple-touch-icon.png
```

## SEO

The project includes:

* Meta description
* Keywords
* Author meta tag
* Open Graph tags
* Twitter card tags
* Custom favicon
* Portfolio preview image

## Development Workflow

Feature work is handled using separate Git branches.

Example:

```bash
git checkout dev
git pull origin dev
git checkout -b feature/projects-section
```

After implementation:

```bash
npx ng build
git add .
git commit -m "feat: add projects page and reuse on home"
git push
```

## Author

**Shubham Deshmukh**
Frontend Developer | Angular | TypeScript | JavaScript

* GitHub: [https://github.com/shubhamdsk](https://github.com/shubhamdsk)
* LinkedIn: [https://www.linkedin.com/in/shubham-deshmukh1720](https://www.linkedin.com/in/shubham-deshmukh1720)

## License

This project is created for personal portfolio use.
