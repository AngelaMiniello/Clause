# Clause frontend

React application built with Next.js App Router, TypeScript and Tailwind CSS.

## Run

Requires Node.js 22.13 or newer.

- `npm install`
- `npm run dev` - http://localhost:4200
- `npm run typecheck` - TypeScript validation
- `npm run build` - production output in `.next/`
- `npm start` - serve the production build on port 4200

## Structure

- `app/layout.tsx` - shared navigation and page shell.
- `app/page.tsx` - home page.
- `app/books/[volumeId]/page.tsx` - empty book detail page with a green background.
- `app/[section]/page.tsx` - temporary section placeholders.
- `components/` - home sections and responsive navigation, styled through Tailwind classes and inline styles in JSX.
- `app/globals.css` - Tailwind imports, base styles and the carousel keyframes.
- `public/` - existing logo, illustrations and book covers.

The reading status and stars on the home page are an interactive demo. Changes are not saved. Search preserves the query in the URL, but catalog integration and authentication are pending.

The Express/Node.js backend is in `../back/` and runs separately. API keys and database credentials belong in its server environment. Never put secrets in `NEXT_PUBLIC_` variables, which are exposed to the browser.
