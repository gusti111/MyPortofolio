<div align="center">

# GUSTY FAQIKH — PERSONAL PORTFOLIO

**A responsive developer portfolio built with React, TypeScript, and Vite.**

Project case studies · Profile · Certificates · Print-ready CV

</div>

---

## Overview

This repository contains a personal portfolio website designed to present software projects, professional background, and contact information through a structured, responsive interface.

The application uses client-side routes and a data-driven project catalog. It is prepared for deployment to Firebase Hosting, with the production build served from the Vite dist directory.

## Experience

- Responsive navigation and page routing.
- Indonesian and English interface toggle.
- Light, dark, and system theme preferences.
- Project search, category filtering, and project detail routes.
- Keyboard command palette using Ctrl/Cmd + K.
- Certificate media gallery with a LinkedIn credentials destination.
- Print-ready CV page with browser Print / Save as PDF support.
- Contact links and copy-email interaction.
- Visible keyboard-focus states and reduced-motion support.

The certificate gallery currently links to the owner's LinkedIn profile rather than inventing individual certificate records. The CV is rendered as a web page and can be printed to PDF after its contents have been reviewed.

## Portfolio visitor journey

```mermaid
flowchart TD
    A["Visitor enters portfolio"] --> B["Home and profile introduction"]
    B --> C{"Choose a destination"}
    C --> D["Projects and case studies"]
    C --> E["Professional background"]
    C --> F["Certificates"]
    C --> G["Print-ready CV"]
    C --> H["Contact"]
    D --> I["Open repository or project details"]
    E --> H
    F --> H
    G --> H
```

## Technology

| Area | Technology |
| --- | --- |
| UI | React 18 |
| Language | TypeScript |
| Build tool | Vite 6 |
| Routing | React Router 7 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| Hosting target | Firebase Hosting |

## Requirements

- Node.js 20.19+ or 22.12+.
- npm.
- Firebase CLI only for deployment.

## Getting started

    git clone https://github.com/gusti111/MyPortofolio.git
    cd MyPortofolio
    npm install
    npm run dev

## Quality checks

Run the TypeScript project check:

    npm run typecheck

Create a production build:

    npm run build

Preview the generated build:

    npm run preview

## Firebase Hosting deployment

The repository is preconfigured for Firebase Hosting project `myportofolio-dc48d`. The Hosting configuration publishes the Vite production output from `dist/` and rewrites application routes to `index.html`.

### Automatic deployment from GitHub

The `.github/workflows/firebase-hosting-deploy.yml` workflow waits for **Portfolio CI** to finish successfully on `main`, rebuilds the same validated commit, and deploys the result to the Firebase live channel.

To enable it:

1. In Firebase / Google Cloud, create or use a service account for the Hosting project and grant the permissions required to deploy Firebase Hosting.
2. Store the service account JSON key in GitHub repository **Settings → Secrets and variables → Actions → New repository secret**.
3. Use this exact secret name: `FIREBASE_SERVICE_ACCOUNT_MYPORTOFOLIO_DC48D`.
4. After the secret is saved, a successful push to `main` will trigger the live deployment. A manual run is also available from GitHub Actions.

The workflow deliberately skips deployment when the secret is absent. Never commit the service-account JSON key to the repository.

Firebase's official GitHub integration can also create the service account, store the secret, and generate workflows through `firebase init hosting:github`: https://firebase.google.com/docs/hosting/github-integration

### Manual deployment

    npm install -g firebase-tools
    firebase login
    firebase use myportofolio-dc48d
    npm ci
    npm run verify:portfolio
    npm run typecheck
    npm run build
    firebase deploy --only hosting --project myportofolio-dc48d

Firebase Hosting serves the production output from `dist/`. Review `firebase.json` and the project ID before deploying.

## Project structure

    MyPortofolio/
    ├── .github/
    │   └── workflows/
    │       ├── ci.yml
    │       └── firebase-hosting-deploy.yml
    ├── public/
    │   ├── assets/       # Original brand and project artwork
    │   ├── robots.txt
    │   └── sitemap.xml
    ├── scripts/
    │   └── verify-portfolio.mjs
    ├── src/
    │   ├── data/
    │   │   └── portfolio.ts
    │   ├── pages/
    │   │   └── SecondaryPages.tsx
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── styles.css
    ├── firebase.json
    ├── index.html
    ├── lighthouserc.json
    ├── package.json
    └── QA-REPORT.md

Portfolio content and project metadata are maintained in `src/data/portfolio.ts`.

## Content accuracy checklist

Before publishing the portfolio, verify all owner-controlled content:

- Education details, study dates, GPA, and expected graduation information.
- Internship dates and role descriptions.
- Project summaries, technology stacks, role attribution, and repository links.
- Certificate names, issuing organizations, and credential destinations.
- Contact information and external profile URLs.

Do not publish unverified achievements or imply that a prototype is a production deployment.

## Design assets

The public/assets directory contains original SVG brand and project assets. They can be edited using a vector editor or directly as SVG source.

## Project status

A personal portfolio front end prepared for Firebase Hosting. No authentication, payment processing, analytics service, or application database is required by the current implementation.

## Author

**Gusty Faqikh** · [GitHub](https://github.com/gusti111) · [LinkedIn](https://www.linkedin.com/in/gusty-faqikh/)