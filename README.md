# Amir Lajevardi — Personal Portfolio

A simple introduction page, with a portrait-and-text layout inspired by [Tara Rezaei's website](https://www.tarark.com/), using original markup, styling and Amir's own content. The links above the introduction text include the résumé, LinkedIn, email and “old website”. They wrap on small screens. The old website (interactive résumé) opens at `/interactive` and includes education, research and academic involvement, projects with repository links, technical skills, the ETHGlobal award and certifications from the current CV.

The interactive résumé uses [Shayan Pardis's original D3 implementation](https://github.com/Shayan-P/Shayan-P.github.io), under its ISC license. It lives in `src/interactive/` and is built into `public/original-portfolio/`. The `/interactive` page embeds it full-screen so its original styles and behavior remain isolated, with a link back to the homepage.

## Folder structure

```text
src/
  app/                Homepage, interactive route, page metadata and global CSS
  components/         Personal assistant chat and its responsive styles
  content/            Shared profile, projects, research, awards, skills and links
  lib/                Portfolio answers, chat types and AI instructions
  interactive/        D3 graph source, icons, styling and upstream licence
  worker/             Cloudflare Worker entry point and assistant API
config/               Interactive build config and hosting metadata helper
public/               Photos, résumé, fonts, logos and social preview image
  original-portfolio/ Generated graph files; do not edit or commit
tests/                Page, graph and deployment checks
dist/                 Generated production output; do not edit or commit
  client/             Browser assets and files copied from public/
  server/             Compiled Worker, chunks and generated Wrangler config
wrangler.jsonc        Cloudflare Worker name and runtime settings
vite.config.ts        Main app build configuration
```

Standard package, TypeScript, Next and ESLint configuration stays at the repository root. `.openai/hosting.json` and the `sites()` build helper preserve the existing Sites integration; they are not Cloudflare account credentials. Public file URLs are unchanged.

## Run locally

Use Node.js 22.13 or newer (Node.js 24 LTS is a good choice).

```bash
npm ci
npm run dev
```

Then open the local address shown in your terminal.

`npm run dev` and `npm run build` automatically build the original portfolio first. While editing its source, run `npm run dev:portfolio` in a second terminal and refresh the page after changes.

## Build and check

```bash
npm run build
npm run typecheck
npm test
```

`npm test` builds both pages before running the page, graph and deployment checks. The build scripts work directly on macOS without Linux-only helper tools. This remains a Vinext/Cloudflare application, not a static HTML export.

`node_modules/`, `dist/`, `.wrangler/`, `.sites-runtime/` and `public/original-portfolio/` are ignored dependency, build and cache folders. They are not source code and should not be uploaded to GitHub. The graph rebuilds automatically before development and production builds. Keep the font, logo and graph licence notices when publishing.

## Deploy to Cloudflare Workers

Deploy this project as a **Worker with static assets**, not by uploading `public/` or `dist/client/` to Cloudflare Pages. The homepage and `/interactive` route need the compiled Worker as well as the browser assets.

### From your Mac

Run these from the repository root:

```bash
npm ci
npm run build
npm run deploy:check
npx wrangler login
npm run deploy
```

`deploy:check` is a local dry run; it does not publish. `deploy` publishes the Worker named `amir-lajevardi-portfolio` to the Cloudflare account you sign in to. Do not run it against an account with an unrelated Worker of the same name.

The deploy script uses `dist/server/wrangler.json`, generated from the root configuration. It uploads `dist/server/` and the static assets in `dist/client/` together. Keep both directories in place; do not select individual files. Wrangler does not upload the entire project, `node_modules/`, npm caches or Git history.

### From GitHub

First commit and push this reorganization to `Amirlaj/personal-website`. In Cloudflare's **Workers & Pages**, create a Worker connected to that repository and use:

| Setting | Value |
| --- | --- |
| Worker name | `amir-lajevardi-portfolio` (must match `wrangler.jsonc`) |
| Production branch | `main` |
| Root directory | Repository root (leave blank) |
| Build command | `npm run build` |
| Deploy command | `npm run deploy` |
| Build variable | `NODE_VERSION=24` |

Cloudflare installs the dependencies from `package.json` and `package-lock.json`. Keep `src/`, `config/`, `public/` source assets, `.openai/hosting.json`, the package files and root configuration in Git. Tests and this README should stay in Git too. Do not commit generated output or secrets. A Worker deployment does not use a Pages "build output directory" setting.

After the first deployment, test the generated workers.dev address before connecting your domain. For automatic deployments, future pushes to the production branch trigger a new build and deployment.

### Connect amirlajevardi.com

The domain must be an active zone in your Cloudflare account. If it is not, add it to Cloudflare and follow Cloudflare's assigned nameserver instructions at the domain registrar. Preserve existing email DNS records; the domain registration can remain at Hostinger.

Then open your Worker → **Settings → Domains & Routes → Add → Custom Domain** and enter `amirlajevardi.com`. Add `www.amirlajevardi.com` separately if wanted. Review existing website DNS records before switching; this changes which site visitors see. Cloudflare configures the custom-domain DNS and certificate. No domain or account changes are performed by the local build.

References: [Workers build settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), [Vite integration](https://developers.cloudflare.com/workers/vite-plugin/get-started/), [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

## Update the content

- Personal details, projects, research, awards, certifications, skills and links: `src/content/portfolio.ts`
- Homepage introduction: `src/app/page.tsx`
- Homepage styling: `src/app/globals.css`
- Homepage portrait: `public/amir-home.jpg`. To change it, put a photo in `public/` and set `profile.portrait` to its URL; the frame is 16:21 and crops with `object-fit: cover`, so a portrait-shaped photo needs no CSS changes. Initials are shown if `profile.portrait` is empty
- Tree topics, descriptions and node pictures: `src/interactive/data.ts`
- Circle illustrations and padded brand logos: `src/interactive/node-art.ts`; assets and source credits: `public/node-art/`
- Original graph renderer and interactions: `src/interactive/visualization.ts`
- Original tooltip: `src/interactive/tooltip.ts`
- Original styling: `src/interactive/style.css`
- Page title and sharing information: `src/app/layout.tsx`
- Résumé download: `public/Amir-Lajevardi-CV.pdf` — replace this file to publish a new CV, keeping the filename so existing links keep working

When the CV changes, update `src/content/portfolio.ts` to match it. The homepage, interactive résumé tree and assistant answers all read from that file, and the tests in `tests/` assert the current CV's wording, node count and repository links.

The homepage and interactive résumé share the contact details in `profile`. Project repositories, research, awards and certifications also come from the shared content file. The central node uses `/amir-portrait.jpeg`, independently of the homepage photo; change `rootItem.picture` to use another photo.

The original author's personal content, photographs, and analytics are not used. See `src/interactive/NOTICE.md` for attribution, license and integration notes. The original interaction model is preserved, including hover-based tooltips; this is not a separate accessibility redesign.

## Personal assistant

The floating blue dot character lives in the “old website” section at `/interactive`. On arrival, a dismissible welcome bubble invites visitors to ask about Amir’s projects. Opening the chat or dismissing the bubble hides it for the rest of that page visit. It opens a compact, keyboard-accessible chat with Projects, Experience and Contact shortcuts, project and CV links, follow-up questions and a New chat button. The character blinks and waves on hover or keyboard focus, with reduced-motion support. Conversations stay in the page’s memory and disappear on refresh. The assistant does not send messages or book meetings.

`GET /api/assistant` reports the current mode; `POST /api/assistant` accepts `{ "messages": [{ "role": "user", "content": "What have you built?" }] }`. Without credentials, it returns clearly labelled, rule-based answers from `src/content/portfolio.ts`, covering projects, research, skills, education, certifications, languages and contact details. This mode is a portfolio guide, not a language model. Unknown details direct visitors to Amir.

For AI-generated replies, configure `OPENAI_API_KEY` as a **server-side secret**. Optionally set `OPENAI_MODEL` (default: `gpt-4.1-mini`). The handler uses the [OpenAI Responses API](https://developers.openai.com/api/docs/guides/text), includes the shared portfolio as context and sends only recent conversation turns. It requests `store: false`; provider data-handling policies still apply. Visitors see a disclosure when AI mode is enabled. No keys are sent to the browser and questions are not logged by application code.

- **Local development:** put `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in an ignored `.dev.vars` file, then restart `npm run dev`. Never use a `VITE_` or `NEXT_PUBLIC_` prefix for the key.
- **Cloudflare:** add `OPENAI_API_KEY` under the Worker’s Settings → Variables and Secrets as a secret, or use `npx wrangler secret put OPENAI_API_KEY`. The existing root Wrangler configuration selects this Worker. Keep secrets out of `wrangler.jsonc` and Git.
- **Sites:** use the OpenAI Developers key-setup workflow, then configure the key through Sites runtime secrets. A local `.dev.vars` file is not deployed.

Requests are limited to 800 characters per question, 11 alternating conversation messages and 16 KB per request. Cross-origin browser submissions are rejected. The built-in limiter allows 15 questions per minute per IP **per Worker isolate**; it is a best-effort throttle, not a global spending limit. Configure provider project spending limits and Cloudflare rate-limiting rules for public AI use. Provider failures or timeouts fall back to portfolio answers with an explicit notice. Tests mock the provider; a real API key is needed to verify live AI responses.

