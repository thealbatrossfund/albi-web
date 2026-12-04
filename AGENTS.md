# ALBi website instructions

## Scope

This repository is the public ALBi landing page and contact page for the
`thealbatrossfund/albi-web` repository. It is deployed as the Cloudflare Worker
`albi-web` with the custom domains `albatross.fund` and `www.albatross.fund`.

## Development and verification

- Install dependencies with `npm ci`.
- Run the regression tests with `npm test`.
- Build the Vite site with `npm run build`.
- Preview a Wrangler deployment with `npx wrangler deploy --dry-run --keep-vars`.
- Deploy the reviewed build with `npx wrangler deploy --keep-vars --message "..."`.
- Verify `/contact` by checking both HTTP status and rendered page content.

## Policy-critical facts

- The public contact URL is `https://albatross.fund/contact`.
- The public developer is WATO Games and the project is ALBi / Albatross Fund.
- The verified contact email is `contact@albatross.fund`.
- Keep the contact page accessible without authentication and keep its navigation
  visible from the homepage.

## Safety

- Do not add credentials or secrets to source, build output, or documentation.
- Preserve the existing single-page landing-page design and unrelated changes.
- The `dist/` directory is the deployed build output; regenerate it with
  `npm run build` rather than editing generated files manually.
