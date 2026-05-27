# N7 Banking Website — React Implementation

Pixel-perfect React.js implementation of the N7 Banking Figma design.

## 🚀 Quick Start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
```

The `build/` folder is ready for deployment (e.g. Vercel).

## 🌐 Deploy to Vercel

1. Push this repo to GitHub
2. Import to [vercel.com](https://vercel.com)
3. Framework Preset: **Create React App**
4. Click Deploy — done!

## 📁 Project Structure

```
src/
  components/
    Navbar.jsx / Navbar.css       — Sticky nav with dropdowns + mobile menu
    Hero.jsx / Hero.css           — Hero with floating banking UI cards
    Solutions.jsx / Solutions.css — 4-solution grid
    Insights.jsx / Insights.css   — Fintech articles section
    CaseStudies.jsx / CaseStudies.css — Slider with case studies
    CTA.jsx / CTA.css             — Call-to-action section
    Footer.jsx / Footer.css       — Multi-column footer with offices
  App.jsx / App.css
  index.js / index.css            — Global styles & tokens
```

## ✅ Features Implemented

- **Pixel-perfect** layout matching Figma design
- **Fully responsive** — desktop / tablet / mobile
- **Sticky navbar** with dropdown menus & mobile hamburger
- **Smooth scroll animations** (IntersectionObserver reveal)
- **Floating banking cards** with CSS animations
- **Case studies slider** with navigation dots
- **CSS custom properties** for consistent design tokens
- **Clean component architecture** — each section is isolated
- **Performance optimized** — no external UI libs, pure CSS animations
