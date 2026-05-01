# Velocity

A SaaS analytics dashboard I built to practice working with Next.js, TypeScript, and SCSS together in a real project structure. The idea was to go beyond tutorial stuff and build something that actually looks and feels like a product.

![Login Screen](public/login.png)

---

## Why I built this

I wanted to challenge myself to build a full multi-page app without leaning on a UI library or Tailwind. Every component, every card, every button style is written from scratch. It pushed me to think about things like design tokens, responsive layouts, and how to structure a project so it doesn't turn into a mess as it grows.

---

## What's in it

A login screen that transitions into a dashboard with six pages:

**Overview** — the landing page of the dashboard. KPI cards, a revenue line chart, plan distribution donut, traffic source table, and a live activity feed.

![Overview](/public/overview.png)

**Analytics** — weekly signups vs churn, a conversion funnel, device breakdown, and top countries.

![Analytics](/public/analytics.png)

**Customers** — a searchable and filterable account table. There's also a scatter chart showing lifetime value against how long someone has been a customer.

![Customers](/public/customers.png)

**Revenue** — ARR, ARPU, LTV, and CAC metrics with a stacked area chart breaking down revenue by plan tier.

![Revenue](/public/revenue.png)

**Reports** — saved and scheduled report management with downloadable exports.

**Settings** — profile, billing info, and notification preferences.

![Mobile](/public/mobile.png)

---

## What I learned

Structuring SCSS properly made a huge difference. Having a `_variables.scss` file for all the design tokens and a `_mixins.scss` for reusable patterns meant I never had to hunt for a color or rewrite the same flexbox line twice. I'd do this on every project now.

Lazy loading the Chart.js components with `dynamic(() => import(...), { ssr: false })` was something I hadn't done before. Charts use browser APIs so they can't render on the server — learning to handle that properly was a good lesson in how Next.js actually works.

Building auth with React Context instead of a library was intentional. It's a demo credential so there's no real backend, but structuring it as a proper context with a hook means dropping in something like NextAuth later would just be a swap in one file.

---

## Stack

- Next.js 15 (App Router)
- TypeScript
- SCSS — no Tailwind, no component libraries
- Chart.js + react-chartjs-2
- React Context for auth and notifications