# System Design Handbook

An original educational website for software engineering students, placement aspirants, and developers preparing for system design interviews.

## What is included

- 49 original lessons across six modules, including 10 detailed system-design case studies.
- 49 self-check quizzes and an interview question bank, a searchable glossary, lesson search, bookmarks and completion tracking.
- Five client-side simulations: round robin/least-connections load balancing, LRU caching, consistent hashing, token bucket rate limiting and database sharding.
- Interactive, zoomable Mermaid architecture diagrams, including UML class and sequence examples, and standalone C++17 implementations.
- Responsive chapter navigation, light/dark themes, syntax-highlighted code, copy controls, previous/next navigation, and print styles.
- Static export in `out/` (included in the delivered archive) with one HTML route per lesson.
- All functionality runs in the browser. No backend, hosted database, API keys, account, CDN JavaScript, or usage tracking is required. Theme, completion and bookmarks are stored locally per browser/origin.

## Requirements

- Node.js 22 or newer (Node 24 recommended).
- npm and internet access for the first dependency installation.
- Optional: Git, GitHub account, Cloudflare account and Wrangler for deployment.

## Run locally

From the extracted `system-design-handbook` directory:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Edit files in `content/` or `components/`; Next development mode automatically refreshes.

## Production static export

```bash
npm run build
npm test
npm run preview
```

Open http://localhost:4173. The included lightweight HTTP server serves the exported directory with proper content types and 404 routing. Do not open index.html via file://; Next's static assets use HTTP root-relative paths.

For optional browser regression testing:

```bash
npx playwright install chromium
npm run test:e2e
```

To use an existing compatible Chromium, set `CHROMIUM_PATH` to its executable (optional). The browser tests run a local static server, exercise search, bookmarks, completion, theme persistence, quizzes, diagrams, simulations, copy, and mobile navigation, and visit every lesson. `npm test` validates content, links and anchors in the export; it compiles and executes the C++17 examples when g++ is installed.

## GitHub upload

Create a new **empty** repository named `system-design-handbook` in GitHub. In the extracted project folder:

```bash
git init
git add .
git commit -m "Initial System Design Handbook"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/system-design-handbook.git
git push -u origin main
```

The .gitignore excludes node_modules, .next, generated out, Wrangler metadata and local environment files. Commit package-lock.json. If using GitHub's web UI, upload/extract source files preserving directory structure; do not upload installed node_modules.

## Deploy on Cloudflare Workers (static assets)

The project already includes `wrangler.jsonc`:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "system-design-handbook",
  "compatibility_date": "2026-12-19",
  "assets": {
    "directory": "./out",
    "html_handling": "force-trailing-slash",
    "not_found_handling": "404-page"
  }
}
```

### Option A — Deploy directly from your computer

1. Sign in to Cloudflare and ensure that Workers is enabled. You can use the Free plan subject to its current limits.
2. In the project directory, run:

```bash
npm ci
npm run build
npx wrangler login
npx wrangler deploy
```

Wrangler prints the final deployed URL. Visit the home page and a direct lesson URL such as `/learn/load-balancing/` and confirm static deep linking, then test dark mode and a quiz.

### Option B — Deploy from GitHub using Workers Builds

1. Upload the source to GitHub as above.
2. In the Cloudflare dashboard, open **Workers & Pages** and choose to create a Worker by connecting a Git repository.
3. Select your repository and the main branch. Set the root directory to the repository root (or the subfolder containing package.json).
4. Set the build command to `npm run build`. The deploy command is `npx wrangler deploy`. Ensure the configured Node version is 22 or newer.
5. Deploy. Every subsequent push to the connected branch can trigger a new static build and deployment.

The exact dashboard wording may change. The Wrangler config tells Cloudflare to serve the `out/` directory as static assets, without Worker application code. No API token needs to be committed. Wrangler authenticates locally or Cloudflare's Git integration supplies deployment permissions.

If using a custom domain, open the deployed Worker settings and add a custom domain or subdomain under Domains & Routes. Follow Cloudflare's domain ownership and routing instructions. The handbook assumes a root deployment on that host, not a nested subpath.

### Why this configuration works

Next.js App Router static export uses `output: 'export'` and `trailingSlash: true`. Build-time `generateStaticParams` exports every lesson and category. Static routes work with Cloudflare's forced-trailing-slash HTML handling. Unknown paths return the custom 404 page rather than a SPA catch-all. There are no route handlers, server actions, required environment variables, or runtime server rendering.

Official references for configuration:
- https://nextjs.org/docs/app/guides/static-exports
- https://nextjs.org/docs/app/api-reference/functions/generate-static-params
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- https://developers.cloudflare.com/workers/wrangler/configuration/

## Project structure

```text
app/                    App Router pages, metadata and global Tailwind styles
  [section]/             Main section routes
  learn/[slug]/          Static lesson route
components/
  Shell.jsx              Sidebar, global search, theme and local progress
  Catalog.jsx            Curriculum, roadmap, glossary, interview and progress
  Lesson.jsx             Markdown, Mermaid, quiz, bookmark and TOC reader
  Labs.jsx               Five interactive simulations
content/
  lessons.mjs            Core topic content and Mermaid generation
  cases.mjs              Hypothetical case studies and sizing
  case-components.mjs    Case-specific component responsibilities
  code.mjs               C++17 examples
  uml.mjs                Class and sequence diagrams
  index.mjs              Unified curriculum and Markdown assembly
public/                 Original site icon
scripts/                Static preview and validation tests
out/                    Generated production static assets
next.config.mjs         Static export settings
wrangler.jsonc          Cloudflare static assets settings
package-lock.json       Exact dependency resolution
```

## Editing content

Every lesson has structured source fields so consistency can be checked automatically. `lessonMarkdown()` assembles standard Markdown, rendered with React Markdown and syntax highlighting; the diagram and quiz sections render the interactive components. The main source of truth is `content/lessons.mjs` and `content/cases.mjs`. To introduce a lesson, add a unique entry to the appropriate collection, then rebuild; navigation, search, quizzes, glossary, progress and static routes derive from the same collection. Preserve the field delimiter and three quiz options. Update expected counts in validation if adding lessons.

## Reference material and originality

The design scope and general technical concepts were informed by the uploaded materials:
- **System_Design_Notes.pdf** — fundamentals and architecture concepts.
- **System Design Interview: An Insider's Guide**, Alex Xu — interview framing, capacity estimation and common architecture problems.
- **System Design: From Fundamentals to Production** (system-design-student-ebook.md) — groundwork in workloads, networking, correctness and scaling.
- **System Design by design karle.pdf** — architecture, gateway, proxy, load balancing and scaling terminology.

The handbook contains independently written explanations, examples, estimates, diagrams and practice questions. The original uploaded books, pages and proprietary illustrations are not redistributed. All case-study traffic numbers and SLOs are hypothetical interview assumptions, not measurements of commercial systems. Simplified illustrations and labs are educational, not benchmark results or production service implementations.

## Known boundaries

LocalStorage is browser- and origin-specific; it is not synchronized to another device and can be cleared by the browser. The simulations are deterministic educational models rather than real distributed services. Mermaid requires client-side JavaScript for diagrams; the readable lesson content is statically rendered, and diagram source is always available. Clipboard copy requires browser clipboard permission / a secure context. Use localhost or HTTPS for best results. Cloudflare deployment requires your own authenticated account; the delivered project is not automatically published.
