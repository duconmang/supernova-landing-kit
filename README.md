# 🚀 Premium Landing Collection (10+ SaaS UI Kit)

Welcome to the **Landing Collection** – a high-performance, ultra-premium UI kit featuring 10 meticulously crafted landing pages for modern SaaS products. Built with React, Vite, and Framer Motion, this collection is designed to help you launch stunning web applications with the highly sought-after "Wow" effect.

![Landing Collection Demo](https://via.placeholder.com/1200x630/050507/ffffff?text=Landing+Collection+SaaS+UI+Kit)

## 💎 Features

- **10 Premium Niche Designs:** Covers FinTech, Fitness, Productivity, Wellness, Travel, AI, and more.
- **60fps Micro-Animations:** Powered by Framer Motion. Every click, scroll, and hover feels alive.
- **Glassmorphism & Dark Mode Aesthetic:** The gold standard for modern tech products.
- **Componentized Architecture:** Easily extract `<ProgressRing />`, `<MiniBarChart />`, `<MorphImage />` for your own apps.
- **Fully Responsive:** Beautifully degrades from widescreen desktop to mobile layout.
- **Easy Theming:** Change 3 CSS variables to match your brand colors across all pages instantly.

---

## 🛠️ Quick Start

### 1. Installation

1. Ensure you have Node.js installed.
2. Clone or download the repository.
3. Run the following commands in your terminal:

```bash
npm install
npm run dev
```

The application will start at `http://localhost:5173/`.

### 2. Exploring the Collection

The router is set up in `src/App.jsx`. The root path `/` acts as a stunning "Showroom" gallery. Simply click on any card to navigate to the specific SaaS landing page (e.g., `/fitpulse`, `/focusflow`).

---

## 🎨 Theming Guide (Customize to your Brand)

We built this kit so you can make it your own in seconds. Open `src/index.css` and locate the `:root` variables block at the top. 

```css
:root {
  /* Core Colors */
  --color-primary: #ef4444;    /* Main brand color */
  --color-accent: #f97316;     /* Secondary gradient color */
  --color-bg: #050507;         /* Main background */
  --color-card-bg: rgba(255, 255, 255, 0.03); /* Glassmorphism background */
  
  /* Typography */
  --font-primary: 'Outfit', 'Inter', system-ui, sans-serif;
}
```

Simply update `--color-primary` and `--color-accent` to your brand's hex codes, and the entire ecosystem—buttons, gradients, charts, and glows—will adapt automatically.

---

## 🧩 Using the Component Library

Instead of wading through structural markup, we've extracted the most premium UI elements into the `/src/components` directory. 

### Examples:

**1. MorphImage (Animated Hero Image)**
```jsx
import { MorphImage } from '../components/ImageFX';

<MorphImage src={imgSrc} alt="Hero" glowColor="var(--color-primary)" />
```

**2. ProgressRing (Animated SVGs)**
```jsx
import { ProgressRing } from '../components/Charts';

<ProgressRing pct={75} color="var(--color-primary)" size={60} />
```

**3. AnimatedSection (Scroll/Load Reveals)**
```jsx
import { AnimatedSection, fromLeft } from '../animations';

<AnimatedSection variants={fromLeft} delay={0.2}>
  <h1>Reveals gracefully from the left!</h1>
</AnimatedSection>
```

---

## 📂 Project Structure

```text
├── public/                 # Static assets (Favicons, etc.)
├── src/
│   ├── animations.jsx      # Framer Motion utility components & variants
│   ├── App.jsx             # Main Router & Page Transition wrapper
│   ├── index.css           # Global styles, variables, & responsive queries
│   ├── assets/             # High-res images and icons
│   ├── components/         # Reusable premium UI components
│   ├── data/               # Mock data for each page (Charts, Plans, etc.)
│   └── pages/              # The 10 specialized Landing Pages
└── package.json            # Scripts & dependencies
```

---

## 📜 License

**Standard License:** You can use this collection for unlimited personal projects and 1 commercial end-product. You cannot resell or redistribute the source code.

**Developer/Team License:** You can use this for unlimited commercial client projects. 

---
*Crafted with ❤️ for developers who love beautiful UI.*
