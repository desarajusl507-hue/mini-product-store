# ElectroHub

ElectroHub is a production-ready electronics storefront built with Next.js 15, React 19, TypeScript, Tailwind CSS, and the App Router. The experience emphasizes SEO, accessibility, responsive design, reusable UI composition, and modern React patterns.

## Project Overview

This project demonstrates a polished public-facing ecommerce experience for an electronics brand. It includes a home page, product catalog, product detail page, cart flow, authentication, about, contact, custom 404 state, and SEO-ready metadata.

## Features

- Responsive hero, featured products, categories, testimonials, and newsletter sections
- Advanced product catalog with search, category filtering, brand filtering, price filtering, rating filtering, sorting, and empty states
- Product detail page with image gallery, description, specifications, features, rating, stock information, and related products
- Cart experience with quantity updates, removal, order summary, and empty state handling
- Mock login and guest login using local storage persistence
- Accessible forms and semantic HTML
- SEO metadata, Open Graph, Twitter tags, canonical URLs, robots.txt, and sitemap generation
- Dark mode and reusable UI components

## Folder Structure

- app/ – route pages, layout, metadata, loading/error/not-found boundaries
- components/ – UI, layout, product, cart, auth, and contact components
- context/ – Cart, Auth, and Theme providers
- hooks/ – reusable hooks for Cart, Auth, and Theme
- data/ – product catalog JSON
- types/ – TypeScript interfaces and shared types
- utils/ – formatting helpers
- constants/ – shared content and navigation constants

## Installation

```bash
npm install
```

## How to Run

```bash
npm run dev
```

Then open <http://localhost:3000>.

## Architecture Decisions

- App Router is used for route-level organization and built-in loading, error, and not-found handling.
- Context API is used for cart, auth, and theme state.
- Reusable UI primitives such as Button, Input, Badge, and SectionTitle reduce duplication and improve consistency.
- Product data lives in static JSON to keep the storefront easy to extend.

## State Management

- CartContext manages cart items and totals.
- AuthContext handles mock account state with local storage persistence.
- ThemeContext manages light/dark mode via local storage and media query fallbacks.

## SEO

- Metadata API is used on pages and shared layout.
- Canonical URLs, Open Graph, Twitter metadata, and a sitemap are included.

## Accessibility

- Semantic HTML landmarks and heading hierarchy are used throughout.
- Keyboard-friendly controls and accessible forms are implemented.

## Performance Optimizations

- Next/Image is used for responsive image loading.
- Dynamic imports help keep the product experience snappy.

## AI Tools Used

- GitHub Copilot for implementation and iterative refinement

## Assumptions

- The project uses local JSON data rather than a backend API.
- Authentication is a mock demonstration and not a production security implementation.

## Limitations

- The checkout flow is a UI placeholder rather than a real payment integration.
- The contact form demonstrates validation and success feedback without a mail backend.

## Future Improvements

- Integrate a real backend or headless CMS for product management
- Add server-side checkout and payment provider integration
- Expand analytics and personalization

## Deployment

The project is prepared for deployment to Vercel. After connecting the repository, use the Vercel dashboard or CLI to deploy the Next.js application.
