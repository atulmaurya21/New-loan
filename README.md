This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

<!-- yarn playwright test -->
<!-- yarn playwright install   -->

## Bundle Analyzer & Performance Metrics

This project uses [@next/bundle-analyzer](https://www.npmjs.com/package/@next/bundle-analyzer) for bundle size analysis.

### Analyze your production bundle:

```bash
ANALYZE=true yarn build
```

After build, open the generated interactive report to inspect your JS/CSS bundles.

### Performance Metrics
- Use [Lighthouse](https://developers.google.com/web/tools/lighthouse/) in Chrome DevTools for real-world performance audits.
- [Web Vitals](https://nextjs.org/docs/app/building-your-application/optimizing/web-vitals) are automatically collected by Next.js. You can extend reporting in `pages/_app.tsx` or `app/layout.tsx`.
- For advanced profiling, use [React Profiler](https://react.dev/reference/react/Profiler) and [Playwright](https://playwright.dev/) for automated performance testing.


[Bundlephobia](https://bundlephobia.com/)
[npm-compare](https://npm-compare.com)