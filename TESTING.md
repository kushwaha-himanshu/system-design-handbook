# Production validation

Validation performed against the final Next.js static export.

| Check | Result |
|---|---|
| npm install and production build | Passed |
| Original lessons and quiz structure | 49 lessons, 49 quizzes passed |
| Public static routes | 57 passed (homepage, seven main sections, 49 lessons) |
| Unique internal links, local assets and fragment anchors | 828 passed |
| C++17 examples | All seven compiled and executed using g++ |
| Chromium E2E | Passed |
| Mermaid diagrams | Every lesson rendered a diagram, plus the UML lesson's class and sequence views |
| Responsive layout | Desktop and mobile Chromium visual checks; mobile navigation and overflow check passed |
| Cloudflare Wrangler static assets configuration | Dry run passed; no live deployment |

Browser regression suite exercises lesson search, direct static lesson routes, zoom, quiz feedback and reset, bookmark and completion persistence, theme persistence, load balancing, cache, token bucket, consistent hashing, sharding, clipboard copy, main section routes and responsive sidebar. It asserts no uncaught browser page errors or failed local HTTP responses during the run.

Repeat the checks:

```sh
npm ci
npm run build
npm test
npx playwright install chromium
npm run test:e2e
npx wrangler deploy --dry-run
```

Tested using Node 24, Next.js 16.5.3, and Chromium via Playwright. This is an educational static website; no live Cloudflare account or cross-device synchronization was tested.
