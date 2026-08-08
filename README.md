# SPARKL — Independent Design Studio

A premium, modern, Awwwards-level creative design studio website built for **Sparkl**. Designed with a monochrome Swiss editorial aesthetic, oversized grotesk typography, interactive HTML5 canvas visual artwork, custom lerp desktop cursor, scroll-driven text reveals, expandable capabilities lists, and a responsive layout system.

---

## 📁 Directory Structure & Architecture

```
sparkl-studio/
├── public/
│   └── assets/                # Portfolio artwork images (motionlabs.jpg, sparkl.jpg, etc.)
├── src/
│   ├── assets/                # Static assets & SVG vectors
│   ├── components/
│   │   ├── About.jsx          # Studio mission copy & 4-card philosophy grid
│   │   ├── BigCTA.jsx         # Full-screen statement CTA + orbital ring canvas
│   │   ├── ContactModal.jsx   # Project brief submission modal & form state
│   │   ├── Cursor.jsx         # Custom lerp desktop follower cursor (ring + dot)
│   │   ├── Footer.jsx         # Multi-timezone live clock, brandmark & social links
│   │   ├── Hero.jsx           # Hero headline, eyebrow & 2D canvas spline mesh
│   │   ├── Loader.jsx         # Initial curtain-reveal page loader animation
│   │   ├── Marquee.jsx        # Infinite continuous scrolling horizontal ticker
│   │   ├── Navbar.jsx         # Sticky header with scroll collapse & mobile drawer
│   │   ├── Process.jsx        # 4-step minimal workflow section
│   │   ├── SelectedWork.jsx   # Asymmetric portfolio grid, hover zoom & detail modal
│   │   ├── Services.jsx       # Expandable 01-05 capabilities list + deliverables
│   │   └── Statement.jsx      # Scroll-driven word opacity highlight section
│   ├── App.jsx                # Main application component & observer setup
│   ├── index.css              # Design tokens, typography, grid & animation engine
│   └── main.jsx               # React DOM entry point
├── index.html                 # Google Fonts & SEO metadata
├── package.json               # Dependencies (React, Lucide-React, Vite)
└── vite.config.js             # Vite configuration
```

---

## 🛠 How to Update Site Content

### 1. Portfolio Projects (`SelectedWork.jsx`)
To add, remove, or edit portfolio projects, open `src/components/SelectedWork.jsx` and edit the `projects` array:

```javascript
const projects = [
  {
    id: '01',
    title: 'MotionLabs',
    category: 'EV / Technology / Brand Identity',
    image: '/assets/motionlabs.jpg', // Place images inside public/assets/
    description: 'A complete futuristic brand visual system...',
    deliverables: ['Brand Architecture', 'Interface Design', '3D Motion System'],
    year: '2026'
  },
  // Add new projects here...
];
```
> **Tip:** Add new portfolio images into the `public/assets/` folder and reference them with `/assets/your-image.jpg`.

---

### 2. Services & Deliverables (`Services.jsx`)
To update services, descriptions, or deliverables list, edit `src/components/Services.jsx`:

```javascript
const services = [
  {
    number: '01',
    title: 'Brand Identity',
    summary: 'Logos, visual systems, typography, color systems...',
    deliverables: [
      'Logo & Icon Marks',
      'Visual Identity Systems',
      'Typography Frameworks'
    ]
  },
  // Add or modify services here...
];
```

---

### 3. Contact Email & Social Links (`Footer.jsx` & `ContactModal.jsx`)
- **Contact Email**: Change `hello@sparkl.studio` in `Footer.jsx` and `ContactModal.jsx`.
- **Social Media Links**: Edit the social links array in `Footer.jsx`:
  ```javascript
  ['Instagram', 'X', 'LinkedIn', 'Behance'].map((social) => ( ... ))
  ```

---

### 4. Design Colors & Typography Tokens (`index.css`)
All design tokens are centralized at the top of `src/index.css`:

```css
:root {
  --bg-primary: #F5F4F0;        /* Warm off-white background */
  --bg-secondary: #EAE8E3;      /* Secondary container background */
  --bg-dark: #0D0D0D;           /* Dark carbon background */
  --text-primary: #0D0D0D;      /* Deep black text */
  --text-secondary: #666562;    /* Slate secondary text */
  --accent: #FF3300;            /* Electric vermilion accent color */
  --font-sans: 'Plus Jakarta Sans', sans-serif;
  --font-display: 'Syne', sans-serif;
  --font-serif: 'Instrument Serif', serif;
}
```
> To change the studio's accent color (e.g. to cobalt blue or acid lime), update `--accent: #FF3300;`.

---

## 💻 Commands Reference

| Command | Action |
|---|---|
| `npm run dev` | Start local development server (`http://localhost:5173`) |
| `npm run build` | Compile production bundle into `dist/` directory |
| `npm run preview` | Test the compiled production build locally |

---

## 🚀 How to Deploy Updates to Vercel

Whenever you make changes to your project, push them to GitHub and Vercel will automatically deploy the update:

```bash
# 1. Stage your changes
git add .

# 2. Commit changes
git commit -m "Update portfolio projects and branding copy"

# 3. Push to GitHub (Vercel updates automatically!)
git push origin main
```
