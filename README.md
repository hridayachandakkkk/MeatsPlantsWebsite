# Meats & Plants Café — React + Vite

A responsive Japanese-inspired café website with an editorial hero, playful motion, separate food and drinks menu galleries, and visit details.

## Run locally

1. Install Node.js (LTS) if it is not already installed: https://nodejs.org/
2. Open this folder in VS Code.
3. Open Terminal → New Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL Vite prints (usually http://localhost:5173).

## Build for publishing

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`. To publish, import this folder into Vercel (or connect its GitHub repository) and use the default Vite build settings: build command `npm run build`, output directory `dist`.

## Menu content

The homepage links to a dedicated `/menu` page with selectable Food and Beverages tabs. Menu items and prices are maintained as text data in `src/main.jsx`. The supplied menu screenshots are kept under `src/assets/menu-reference/` for reference only; they are not displayed or included as public website assets. Update the address and opening hours in `src/main.jsx` if café details change. The Instagram account details can also be updated there.

## Tech

- React + Vite
- Framer Motion
- Lucide React
- Responsive custom CSS
