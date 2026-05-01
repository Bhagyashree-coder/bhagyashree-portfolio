# bhagyashree-portfolio

Personal portfolio website for **Bhagyashree Thombe** — IT Engineering student, Java full-stack developer, NPTEL Elite certified.

Built with Next.js 14, Tailwind CSS, and zero external UI dependencies. Production-grade, fully responsive, dark-mode-first.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + custom CSS variables
- **Fonts**: Playfair Display, JetBrains Mono, DM Sans (Google Fonts)
- **Animations**: CSS keyframes + IntersectionObserver
- **Canvas**: Vanilla JS particle system (Hero section)

---

## Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/Bhagyashree-coder/bhagyashree-portfolio.git
cd bhagyashree-portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
bhagyashree-portfolio/
├── app/
│   ├── globals.css        # Design tokens, animations, base styles
│   ├── layout.js          # Root layout + metadata
│   └── page.js            # Page composition
├── components/
│   ├── Navbar.jsx         # Fixed top nav with scroll-aware styling
│   ├── Hero.jsx           # Particle canvas hero with animated stats
│   ├── About.jsx          # Bio, education, trait cards
│   ├── Projects.jsx       # Featured project cards with tech stack
│   ├── Skills.jsx         # Animated skill bars + certifications
│   ├── Contact.jsx        # Contact links grid
│   └── Footer.jsx         # Minimal footer
├── public/                # Static assets
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Design Decisions

- **Dark editorial aesthetic** — Playfair Display for headlines creates authority; JetBrains Mono for code elements adds authenticity
- **Amber/gold accent** — Warm, distinctive, avoids the generic blue/purple palette
- **Grain overlay** — Adds depth and tactility via SVG filter
- **Particle canvas** — Subtle ambient animation without JavaScript-heavy libraries
- **IntersectionObserver animations** — Staggered reveals on scroll, no GSAP dependency
- **Responsive grid** — CSS Grid with `auto-fit` / `minmax` for seamless breakpoints

---

## Build

```bash
npm run build
npm start
```

No environment variables required.
