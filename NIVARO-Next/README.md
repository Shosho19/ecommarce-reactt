# NIVARO — E-commerce

A Next.js App Router storefront, rebuilt from the submitted React prototype. The app communicates with Route Academy's public e-commerce API. No mock purchase or authentication success is generated.

## Requirements and startup

- Node.js 20.9+ (prefer a currently supported LTS release), npm, Internet access.
- Windows: extract the ZIP and double-click `START NIVARO.bat`. It creates `.env.local` with a random NextAuth secret, installs packages if necessary, runs the contract checks, TypeScript check and production build, then starts Next.js on localhost:3000. Keep the terminal open. Ensure port 3000 is free. The initial install needs Internet. If Node is missing the launcher opens the official download page.
- Manual: copy `.env.example` to `.env.local`, replace `NEXTAUTH_SECRET` with a cryptographically random secret (`node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`), then `npm install`, `npm run dev`. Open http://localhost:3000.
- Production verification: `npm run test:contracts`, `npm run verify`, `npm start`; then `npm run test:smoke` from another terminal.
- For deployment, configure `NEXTAUTH_URL` to the public HTTPS origin and `NEXTAUTH_SECRET` to a strong secret in your deployment environment. Do not commit `.env.local`.

## Required stack — actual implementation locations

| Requirement | Implementation |
| --- | --- |
| Next.js App Router | `app/layout.tsx`, `app/page.tsx`, file-system routes, async Server Components, dynamic `[id]` routes |
| TypeScript | `.ts`/`.tsx` files, strict `tsconfig.json`, `lib/types.ts` |
| React Hook Form + Zod | `components/forms.tsx`, `lib/schemas.ts`, `useForm`, `zodResolver` |
| NextAuth login | `lib/auth.ts`, `app/api/auth/[...nextauth]/route.ts`, `signIn('credentials')` |
| Server Actions | `app/actions/store.ts`, `app/actions/account.ts` — `use server`, server-side validation, auth and revalidation |
| API adapter | `lib/api.ts` — server-only fetch; private requests are uncached |

Public product listing, product details, category/brand listing and details, home; login/register/forgot password/change password; authenticated cart display/add/update/remove; wishlist display/add/remove; cash checkout, Stripe checkout-session redirect and order history. `/allorders` forwards to `/orders` for the payment return. Account password change signs out so the next login gets a fresh Route token. The Route token is kept inside NextAuth's encrypted JWT cookie and not returned in the public session object.

## Verification status

The source was generated and statically syntax-checked in an environment without npm registry access. Dependencies could not be downloaded; there is no verified production build or live end-to-end test, nor a generated lockfile. The launcher installs real packages rather than bundling the previous React-only application. Run the verification commands above before course submission. Email reset requires a real account and inbox; Stripe requires a test-compatible checkout session. Use only test credentials and payment methods supported by Route's API. The original Figma was not accessible in previous attempts, so visual matching is not verified.

References: https://nextjs.org/docs/app/getting-started/mutating-data ; https://next-auth.js.org/configuration/nextjs ; https://documenter.getpostman.com/view/5709532/2s93JqTRWN

## Reviewed changes
- Updated minimum Next.js 15 and NextAuth 4 patch versions; React 19.2 release line. Exact resolved dependency versions and lockfile are not available until installation.
- Added contract tests using real Zod and mocked downstream APIs, plus HTTP smoke checks and a GitHub Actions workflow. These do not place real orders. The CI workflow is included but has not been run.
- Improved filter validation, failure messages, image fallback, keyboard focus and responsive layout safeguards.
