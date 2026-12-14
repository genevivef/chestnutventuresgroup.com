# [chestnutventuresgroup.com](https://chestnutventuresgroup.com)

The website for Chestnut Ventures Group, a venture capital firm that invests in early-stage startups.

## Tech Stack

- **[Svelte](https://svelte.dev)** (Svelte 5) - frontend framework
- **[SvelteKit](https://svelte.dev/docs/kit)** (SvelteKit 3) - full-stack framework
- **[Tailwind CSS](https://tailwindcss.com)** (Tailwind 4) - styling
- **[shadcn-svelte](https://shadcn-svelte.com)** - UI components (built on **[bits-ui](https://bits-ui.com)**)
- **[Cloudflare Workers](https://developers.cloudflare.com/workers/)** - deployment platform, configured in `cloudflare.config.ts` and deployed with the [Cloudflare CLI](https://developers.cloudflare.com/cf/) (`npx cf deploy`, or `npx cf previews deploy` for a preview)

## Getting Started

```sh
npm i
npm run dev
```
