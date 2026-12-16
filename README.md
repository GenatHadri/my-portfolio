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

## Performance

Lighthouse (PageSpeed Insights, mobile, Slow 4G, Moto G Power), Dec 16, 2026:

| Metric      | Before | After  |
| ----------- | ------ | ------ |
| Performance | 79     | 100    |
| LCP         | 4.7 s  | 0.9 s  |
| Speed Index | 3.7 s  | 1.6 s  |
| TBT         | 200 ms | 50 ms  |
| FCP         | 0.9 s  | 0.9 s  |
| CLS         | 0      | 0.01   |

Accessibility, Best Practices and SEO: 100 both before and after.

What changed:

- **Server-rendered the homepage.** It was loaded with `dynamic(..., { ssr: false })`, so the HTML was empty until JS loaded. This was most of the LCP cost.
- **Hero text no longer fades in from `opacity: 0`**, so the LCP element paints immediately (it still slides up).
- **Inlined CSS** with `experimental.inlineCss`, removing the render-blocking stylesheet request.
- **Google Analytics loads with `lazyOnload`**, keeping it off the critical path.

Re-test: [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https://genathadri.com/)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
