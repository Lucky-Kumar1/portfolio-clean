# Lucky Kumar — Developer Portfolio

Static personal portfolio website built with Next.js 15 (App Router, `output: "export"`), TypeScript, and Tailwind CSS, showcasing my background as a Computer Science student exploring AI/ML, full-stack web development, Linux, and DevOps practices.

## Overview

- **Framework:** Next.js 15 (static HTML export) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Animations:** GSAP (`ScrollTrigger`) & Framer Motion
- **Icons:** Lucide React
- **Contact Form:** Static client-side validation with honeypot check; submits to `NEXT_PUBLIC_FORM_ENDPOINT` if configured, or opens the visitor's email client via `mailto:`

### Sections

- **Hero:** Animated introduction, rotating roles, social links, and resume download (`/resume.pdf` saved as `lucky-kumar-resume.pdf`).
- **About:** Interactive monogram panel that reveals the profile portrait on hover, focus, or tap.
- **Skills:** Categorized toolkit covering **AI & Machine Learning**, **Frontend**, **Backend & Languages**, and **Tools**.
- **Projects:** Showcase with expandable *Problem & Solution* details, optional GitHub/demo links, and an `In progress` badge for planned work.
- **Journey:** Education, internship, and ongoing learning timeline.
- **Contact:** Email copy button and static contact form.

## Run Locally

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Typecheck, lint, and build the static site:**

   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```

   `npm run build` runs `scripts/check-assets.mjs` first and outputs the static site to `out/`.

### Optional Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | URL prefix when hosted under a subpath (for example `/portfolio` on GitHub Pages); empty locally and in Docker |
| `NEXT_PUBLIC_SITE_URL` | Deployed site origin used for `sitemap.xml`, `robots.txt`, and Open Graph metadata |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional form endpoint (such as Formspree); if unset, the form opens a pre-filled `mailto:` draft |

## Docker

The [Dockerfile](Dockerfile) uses a two-stage build (`node:22-alpine` to build `out/`, then `nginx:1.27-alpine` with [nginx.conf](nginx.conf) to serve it on port `80`).

Build the image and run the container:

```bash
docker build -t lucky-portfolio . ; docker run -d --name portfolio -p 8080:80 lucky-portfolio
```

Then open [http://localhost:8080](http://localhost:8080).

## GitHub Pages Deployment

Deployment is automated by [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. Triggers on pushes to `main` or manual `workflow_dispatch`.
2. Installs dependencies with `npm ci` on Node 22.
3. Builds the static export (`npm run build`) with:
   - `NEXT_PUBLIC_BASE_PATH=/<repository-name>` (prefixed onto `/public` paths via `asset()` in `src/lib/paths.ts` and Next.js `basePath`)
   - `NEXT_PUBLIC_SITE_URL=https://<owner>.github.io`
4. Adds `out/.nojekyll` so `_next/` assets are served without Jekyll filtering.
5. Uploads `out/` with `actions/upload-pages-artifact` and publishes it with `actions/deploy-pages`.

In your GitHub repository settings under **Settings → Pages**, set **Source** to **GitHub Actions**.

## Project Structure

```text
.github/workflows/deploy.yml  # GitHub Pages build & deploy workflow
Dockerfile                    # Multi-stage Node + Nginx static container
nginx.conf                    # Nginx configuration for serving out/
public/
  images/profile.jpg          # About section portrait
  projects/                   # Optional project screenshots
  resume.pdf                  # Downloadable resume
scripts/
  check-assets.mjs            # Prebuild check for resume & portrait assets
src/
  app/                        # App Router pages, static metadata, styles
  components/                 # Layout, sections, animations, and UI primitives
  data/                       # Portfolio content (personal, skills, projects, experience, site)
  lib/                        # Base path helper (paths.ts), asset checks, utilities
  types/                      # Shared TypeScript interfaces
```

## Contact

- **Email:** luckuvankwani@gmail.com
- **GitHub:** [github.com/Lucky-Kumar1](https://github.com/Lucky-Kumar1)
- **LinkedIn:** [linkedin.com/in/lucky-kumar-0b0ab332a](https://www.linkedin.com/in/lucky-kumar-0b0ab332a/)
