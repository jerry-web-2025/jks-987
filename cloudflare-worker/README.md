# 987 Cloudflare Worker

This Worker exposes `POST /api/chat` and uses the Cloudflare Workers AI binding. It does not expose an AI credential or call a third-party AI API.

## Model and usage

The Worker uses `@cf/ibm-granite/granite-4.0-h-micro`, listed in Cloudflare's Workers AI catalog as a hosted text-generation model with a 131,000-token context window. Cloudflare's published unit prices are $0.017 per million input tokens and $0.112 per million output tokens. Workers AI currently includes 10,000 Neurons per day at no charge; use above the daily allocation requires the Workers Paid plan and is billed at $0.011 per 1,000 Neurons. Actual consumption varies by prompt and response. The Worker limits message size/history and generated output to help control usage.

Sources:

- [Workers AI model catalog and Granite model](https://developers.cloudflare.com/workers-ai/models/granite-4.0-h-micro/)
- [Workers AI pricing and daily free allocation](https://developers.cloudflare.com/workers-ai/platform/pricing/)
- [Workers AI request limits](https://developers.cloudflare.com/workers-ai/platform/limits/)
- [Workers AI bindings](https://developers.cloudflare.com/workers-ai/configuration/bindings/)
- [Workers rate-limit binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)

Cloudflare's limits/pricing can change; confirm them in the linked official documentation before launch.

## Local development

From the repository root:

1. Copy `.env.example` to `.env.local`. Keep `VITE_987_API_URL=http://localhost:8787`.
2. Copy `cloudflare-worker/.dev.vars.example` to `cloudflare-worker/.dev.vars`; its allowed origin should remain `http://localhost:5173` for local Vite.
3. Install packages with `npm ci`.
4. In one terminal run `npm run worker:dev`.
5. In another terminal run `npm run dev`.
6. Open `http://localhost:5173`.

The local Worker uses its configured Workers AI binding and may require Wrangler login/account access to invoke real inference. Unit tests use a mock binding and do not claim to test a live model.

## Deploy the Worker

1. Create/sign in to a Cloudflare account and enable Workers AI for the account.
2. Install Wrangler through the project's dev dependency (`npm ci`), then authenticate: `npx wrangler login`.
3. Edit `wrangler.jsonc` and replace `https://YOUR-USERNAME.github.io` with the exact origin that serves the site (scheme and hostname only, no repository path). For a custom Pages domain, use that domain instead.
4. From the repository root run `npm run worker:deploy`. Wrangler creates/deploys `jks-987-assistant-api` and provides its `workers.dev` URL. No AI API key or secret is required; the AI binding is configured in Wrangler.
5. Verify the Worker health endpoint using the deployed URL and allowed origin:

   ```sh
   curl -i -H "Origin: https://YOUR-USERNAME.github.io" https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/health
   ```

   It should return HTTP 200 and `{"ok":true,"assistant":"987"}`. A chat request from that same origin invokes Workers AI. A different origin should receive HTTP 403.

The rate-limit binding is 8 requests per minute per visitor IP and Cloudflare location. Cloudflare documents this binding as approximate and location-scoped; it is abuse protection, not a strict global quota. Visitor message contents are not logged or persisted by this Worker.

## Deploy the website to GitHub Pages

The repository workspace did not contain a Pages workflow, so `.github/workflows/deploy-pages.yml` was added. It builds with Vite's production command, sets the proper root/project base path, publishes a 404 fallback for React Router routes, and deploys using GitHub Pages Actions.

1. Push this project to the intended GitHub repository and ensure its default branch is `main` (or update the workflow branch).
2. In repository **Settings → Pages**, set the build/deployment source to **GitHub Actions**.
3. After deploying the Worker, add the repository Actions variable `VITE_987_API_URL` with the Worker origin, for example `https://jks-987-assistant-api.YOUR-SUBDOMAIN.workers.dev` (do not include `/api/chat`).
4. Ensure the Worker `ALLOWED_ORIGIN` matches the GitHub Pages origin exactly. A project site still uses the origin `https://YOUR-USERNAME.github.io`, without `/<repository-name>`.
5. Push to `main` or manually run **Deploy website to GitHub Pages** from the Actions tab. If the Worker URL variable is missing, the frontend intentionally reports that 987 is not connected rather than using a fake response.

GitHub Pages remains the website host; Cloudflare hosts only the AI API.
