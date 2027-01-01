# Duke Fredrick Attah — DevOps Portfolio

Personal portfolio for **Duke Fredrick Attah**, a DevOps Engineer and Software Developer in Lagos, Nigeria. A light, pearlescent liquid-glass single-page site with a cutout portrait hero, project case studies, a Markdown/MDX blog, a printable resume and a working contact form.

- **Live site:** <https://dukeattah.vercel.app> (set `NEXT_PUBLIC_SITE_URL` if you attach a custom domain)
- **Resume:** [`/resume`](https://dukeattah.vercel.app/resume) · [PDF download](https://dukeattah.vercel.app/resume/Duke-Fredrick-Attah-Resume.pdf)
- **GitHub:** [@VeilInsipred](https://github.com/VeilInsipred)
- **LinkedIn:** [duke-attah](https://www.linkedin.com/in/duke-attah-56b34635a/)

## Features

- **Pearl liquid-glass design system** — frosted white panels on a pale pearl-lilac backdrop, pill navigation with scrollspy, pastel icon tiles, violet/indigo accents and iridescent orb decorations, responsive from 360 px up.
- **Cutout hero** — a background-removed portrait (Real-ESRGAN upscaled, `rembg` matte) framed in an organic glass blob with floating glass cards for years of experience, release velocity and a sparkle badge, plus a trusted-by logo row.
- **Sections** — about with key stats, services, technologies, featured projects, a five-step working process, credentials & community, and a split contact panel with an iridescent glass orb.
- **Glass subpages** — projects index and case studies, blog index and posts, resume and custom 404 all share the same light glass panels and tokens.
- **Project case studies** — five projects with dedicated pages at `/projects/[slug]`: problem, approach, outcomes, stack and links. Four link to real open-source repositories; one is the live Celebrate Naija platform.
- **Blog** — five MDX posts with styled code blocks, GFM tables, reading time, tags and related-post cards, built from `content/blog/*.mdx`.
- **Resume** — a compact two-page resume at `/resume` plus a generated PDF served from `public/resume/`, with a print stylesheet for re-exporting.
- **Contact** — Web3Forms-powered form with inline validation and a graceful `mailto:` fallback when no access key is configured.
- **SEO & sharing** — per-page metadata, Open Graph/Twitter images generated with `next/og`, `sitemap.xml`, `robots.txt` and JSON-LD `Person` schema.
- **Accessibility** — semantic landmarks, a keyboard-friendly mobile menu that closes on Escape, visible focus rings and motion-reduction support throughout.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, hand-written CSS design system in `app/globals.css` |
| Motion | Framer Motion (`Reveal` scroll animations, hero entrance, floating cards) |
| Content | MDX via `@next/mdx` + `remark-gfm`, typed data modules in `lib/content/` |
| Icons | [Simple Icons](https://simpleicons.org/) paths generated at dev time + custom AWS/LinkedIn paths |
| Language | TypeScript (strict) |
| Forms | [Web3Forms](https://web3forms.com/) (free access key, no backend) |
| Hosting | Vercel |

## Getting started

Prerequisites: Node.js 20.9+ (built and tested on Node 24) and npm.

```bash
cd "Duke's Portfolio"
npm install
cp .env.example .env.local   # optional for local dev — see Environment variables
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run lint        # ESLint (eslint-config-next core-web-vitals + TypeScript)
npm run typecheck   # tsc --noEmit
npm run build       # full production build + static generation
```

`npm run build` pre-renders every route, including `/projects/[slug]`, `/blog/[slug]`, `/resume`, `/sitemap.xml`, `/robots.txt` and the Open Graph image.

## Environment variables

Copy `.env.example` to `.env.local` and fill in as needed. Both variables are optional for local preview.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Recommended for the contact form | Access key from [web3forms.com](https://web3forms.com) (sent to your email). Without it, the contact form shows a notice and falls back to opening the visitor's mail client addressed to `dukechris69@gmail.com`. |
| `NEXT_PUBLIC_SITE_URL` | Recommended on Vercel | Public origin used for canonical URLs, Open Graph metadata, JSON-LD and `sitemap.xml`. Defaults to `https://dukeattah.vercel.app`. |

Add both variables in **Vercel → Project → Settings → Environment Variables** for Production, Preview and Development, then redeploy. Because they are `NEXT_PUBLIC_*`, they are read at build time.

## Editing content

| What | Where |
| --- | --- |
| Name, role, bio, email, phone, WhatsApp, social links, navigation, SEO title | `lib/siteConfig.ts` |
| Hero copy, cutout portrait, floating cards, trusted logos | `components/Hero.tsx` |
| About copy and stats | `components/About.tsx` |
| Services and process steps | `lib/content/services.ts`, `components/Process.tsx` |
| Tool tiles and secondary toolkit chips | `lib/content/skills.ts` |
| Credentials, certifications, education and about stats | `lib/content/experience.ts` |
| Projects (overview, problem, approach, highlights, stack, repo/live URLs) | `lib/content/projects.ts` |
| Project preview mockups (CSS-drawn) | `components/ProjectVisual.tsx` |
| Blog metadata and ordering | `lib/content/posts.ts` |
| Blog posts (MDX) | `content/blog/<slug>.mdx` — the filename must match the post `slug` |
| Resume layout | `app/resume/page.tsx` |
| Tool logos | `scripts/generate-logos.mjs` → `lib/logos.ts` (`npm run logos`) |

### Blog posts

To add a post:

1. Add `content/blog/my-new-post.mdx`.
2. Add an entry with the same `slug` to `lib/content/posts.ts` (`title`, `slug`, `excerpt`, `date`, `readingTime`, `tags`, optional `featured`).
3. Re-run `npm run build` to verify the MDX compiles.

### Resume PDF

The resume page (`app/resume/page.tsx`) is the single source of truth. The downloadable PDF in `public/resume/Duke-Fredrick-Attah-Resume.pdf` was generated from the production `/resume` route with headless Edge/Chrome, using the print stylesheet in `app/globals.css`:

```bash
# start the production server on any port, then:
msedge --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=public/resume/Duke-Fredrick-Attah-Resume.pdf \
  http://localhost:3000/resume
```

(Use `google-chrome` or `chromium` in place of `msedge` on Linux/macOS.) The layout is tuned to fit exactly two A4 pages; verify the page count after editing and rebuild so the new PDF is copied into `.next`/served from `public`.

### Tool logos

`lib/logos.ts` is generated from the `simple-icons` dev dependency. To refresh brand marks after upgrading it:

```bash
npm install
npm run logos
```

AWS and LinkedIn are not in Simple Icons anymore, so their paths are maintained manually inside `scripts/generate-logos.mjs`.

## Project structure

```text
.
├── app/
│   ├── layout.tsx              # metadata, fonts, JSON-LD, nav/footer shell
│   ├── page.tsx                # home (all landing sections)
│   ├── projects/page.tsx       # all projects
│   ├── projects/[slug]/page.tsx# case study pages (generateStaticParams)
│   ├── blog/page.tsx           # all posts
│   ├── blog/[slug]/page.tsx    # MDX post pages
│   ├── resume/page.tsx         # two-page resume (print-ready)
│   ├── opengraph-image.tsx     # generated OG/Twitter card
│   ├── sitemap.ts, robots.ts   # SEO routes
│   ├── not-found.tsx
│   └── globals.css             # design system, animations, print CSS
├── components/
│   ├── Hero.tsx, Nav.tsx, About.tsx, Services.tsx, Skills.tsx
│   ├── ProjectsShowcase.tsx, ProjectCard.tsx, ProjectVisual.tsx
│   ├── Process.tsx, ExperienceSection.tsx, Contact.tsx, Footer.tsx
│   └── SectionHeader.tsx, Reveal.tsx, LogoIcon.tsx, PrintButton.tsx
├── content/blog/*.mdx          # five MDX posts
├── lib/
│   ├── siteConfig.ts
│   ├── logos.ts                # generated icon paths
│   └── content/                # typed content: projects, posts, experience, services, skills
├── public/
│   ├── duke-cutout.png         # transparent hero portrait (800×800)
│   ├── duke.jpg                # square portrait (800×800, used by the résumé)
│   └── resume/Duke-Fredrick-Attah-Resume.pdf
├── scripts/generate-logos.mjs
├── next.config.ts, mdx-components.tsx, tsconfig.json, eslint.config.mjs
└── package.json
```

## Deployment (Vercel)

The repo is a standard Next.js app, so Vercel needs almost no configuration:

- **Production:** <https://dukeattah.vercel.app> (project `duke-portfolio`, connected to this repo).
- The legacy GitHub Pages URL (<https://veilinsipred.github.io/duke-portfolio/>) is a static redirect via the root `index.html` and `.nojekyll` files.

1. Import `VeilInsipred/duke-portfolio` in Vercel (Framework Preset: **Next.js**; Build Command `npm run build`; Output: `.next`).
2. Add `NEXT_PUBLIC_WEB3FORMS_KEY` and `NEXT_PUBLIC_SITE_URL` under **Settings → Environment Variables**.
3. Deploy. Every push to `main` then produces a production deployment; pull requests get preview URLs.

Or from the CLI:

```bash
npm i -g vercel
vercel login
vercel --prod
```

No backend, database or server configuration is required. The resume PDF and portrait are static files in `public/`.

## Related project repositories

| Project | Repository | Notes |
| --- | --- | --- |
| ShipGate — CI/CD Pipeline | [VeilInsipred/ci-cd-pipeline](https://github.com/VeilInsipred/ci-cd-pipeline) | Security-gated GitHub Actions pipeline: lint, test, build, Trivy scan, GHCR push, deploy smoke test |
| AWS IaC with Terraform + LocalStack | [VeilInsipred/terraform-aws-localstack](https://github.com/VeilInsipred/terraform-aws-localstack) | Five reusable modules (network, compute, storage, IAM, monitoring) verified in CI against LocalStack for $0 |
| Kubernetes Observability Lab | [VeilInsipred/k8s-observability-lab](https://github.com/VeilInsipred/k8s-observability-lab) | kind + kube-prometheus-stack, demo API, ServiceMonitor, four alerts, dashboard provisioned from a ConfigMap |
| Linux Ops Toolkit | [VeilInsipred/linux-ops-toolkit](https://github.com/VeilInsipred/linux-ops-toolkit) | Strict-mode Bash and stdlib Python ops scripts tested with bats, pytest and ShellCheck in CI |
| Celebrate Naija | [celebrate-naija.com.ng](https://celebrate-naija.com.ng) | Live Next.js event platform (client repository is private) |

## Contact

- Email: [dukechris69@gmail.com](mailto:dukechris69@gmail.com)
- Phone: [+234 707 229 7021](tel:+2347072297021)
- WhatsApp: [+234 810 148 2545](https://wa.me/2348101482545)
- Location: Lagos, Nigeria

## License

Portfolio content and résumé © Duke Fredrick Attah. Source code is released under the MIT License — see [`LICENSE`](./LICENSE).
