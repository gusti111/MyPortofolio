# Portfolio QA / Release Report

## Release target

- Repository: [gusti111/MyPortofolio](https://github.com/gusti111/MyPortofolio)
- Production hosting target: Firebase Hosting
- Firebase project: `myportofolio-dc48d`
- Production build directory: `dist/`
- Merged release commit: `d41b1b1d7c99c67894917f6264f8d6dc757416af`
- Pull request: [#6 — Performance, accessibility, and final QA](https://github.com/gusti111/MyPortofolio/pull/6)

## Automated validation

The final PR workflow run completed successfully:

- `npm ci`
- Portfolio content and SEO integrity checks
- Production dependency audit (moderate threshold)
- High-severity dependency audit
- TypeScript validation
- Vite production build
- Lighthouse CI across eight real SPA routes

The merge commit also passed the `Portfolio CI` push-to-main run.

## Lighthouse results

Measured by Lighthouse CI against the built local SPA in GitHub Actions. These are not measurements from the public Firebase origin.

| Route | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Home | 93 | 100 | 100 | 100 |
| About | 91 | 100 | 100 | 100 |
| Projects | 99 | 100 | 100 | 100 |
| GuruPro case study | 91 | 100 | 100 | 100 |
| Experience | 99 | 100 | 100 | 100 |
| Certifications | 96 | 100 | 100 | 100 |
| Resume | 99 | 100 | 100 | 100 |
| Contact | 91 | 100 | 100 | 100 |
| **Average** | **94.875** | **100** | **100** | **100** |

Additional observations from the same run:

- Cumulative Layout Shift (CLS): 0 on all eight routes.
- Total Blocking Time (TBT): 0–50 ms across the tested routes.
- The first visible project cover receives eager loading and high fetch priority; later project covers remain lazy-loaded.
- Reduced-motion handling remains enabled.

Lighthouse scores vary with runner and test conditions. Use the per-route values above as the recorded CI result, not as a guarantee of identical performance on every device or network.

## Implemented improvements

- Data-driven project case studies aligned with the reviewed repository READMEs.
- Route-aware document title, description, Open Graph, Twitter, and canonical metadata.
- `robots.txt` and sitemap generation for the portfolio routes.
- Firebase Hosting cache and security headers.
- Patched React Router dependency.
- Improved project-card accessible names and heading hierarchy.
- Increased text contrast and readability for experience, certification, and CV pages.
- Asynchronous font loading with optional font display.
- Stable route rendering without a layout-shifting lazy fallback.
- Lighthouse and content-integrity checks in GitHub Actions.

## Hosting and deployment status

- Firebase Hosting is configured in `firebase.json` and `.firebaserc`.
- The repository previously had no Firebase deployment workflow.
- A Firebase live-deployment workflow is included in the release PR. It only deploys after Portfolio CI succeeds on `main`, or a manual run is started from `main`.
- The first post-merge Firebase workflow run (#3, 29 November 2026) completed with deployment skipped because the repository secret `FIREBASE_SERVICE_ACCOUNT_MYPORTOFOLIO_DC48D` was empty/unconfigured. No Firebase live deployment was performed.
- The workflow requires the GitHub repository secret `FIREBASE_SERVICE_ACCOUNT_MYPORTOFOLIO_DC48D`. If that secret is absent, the workflow skips deployment and reports the missing setup; it does not expose credentials or fail the application CI. When deployed, a smoke test checks the Vite asset entry point, a direct project route, `robots.txt`, and `sitemap.xml`.
- The GitHub Pages workflow observed during QA used the default Jekyll source build from the repository root. It did not build the Vite `dist/` bundle and is not treated as the production application deployment.

## Remaining manual release checks

1. Add the Firebase service-account JSON as the GitHub repository secret named above. Firebase documents `firebase init hosting:github` as the supported setup flow that provisions the service account and stores its key in GitHub Secrets; retain only the intended live-deploy workflow to avoid duplicate deploys.
2. Confirm the next Firebase deployment reports success.
3. Open the live Firebase domain on desktop and mobile and verify routes, images, CV print, contact links, theme, language switch, and command palette.
4. Recheck current GPA, academic dates, internship dates, certificates, and project contributions against the owner's latest records before using the portfolio for recruitment.

## Verdict

**Source and automated local-build QA passed. Firebase live deployment and public-origin visual verification are not yet confirmed.** Do not describe the Firebase site as updated until the Firebase deployment workflow reports success and the public domain has been checked.
