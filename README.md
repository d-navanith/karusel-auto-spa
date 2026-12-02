# KARUSEL Auto Spa — Luxury Automotive Detailing & 360° Interactive Showcase

🌐 **Live Website:** [https://karusel-auto-spa.runasp.net/](https://karusel-auto-spa.runasp.net/)

A modern, cinematic Single Page Application (SPA) built for **KARUSEL Auto Spa Timișoara** — featuring an obsidian-and-crimson luxury design system, a scroll-driven 3D Three.js + GSAP 360° vehicle showcase, responsive mobile & desktop studio video presentation, interactive before/after comparisons, and IIS/MonsterASP.NET production deployment support.

---

## Screenshots

### Desktop Hero & Animated Brand Stamp
![Desktop Hero](screenshots/desktop-hero.png)

### Interactive 360° Scroll-Driven Studio Showcase (Three.js + GSAP ScrollTrigger)
![Desktop 360 Showcase](screenshots/desktop-360-showcase.png)

### Services & Pricing Packages
![Desktop Services](screenshots/desktop-services.png)

### Responsive Mobile Views
| Mobile Hero (16:9 Uncropped Video) | Mobile 360° Interactive Studio |
| :---: | :---: |
| ![Mobile Hero](screenshots/mobile-hero.png) | ![Mobile 360 Showcase](screenshots/mobile-360-showcase.png) |

---

## Key Features

- **Cinematic Hero Section**: Full-bleed dark-studio video on desktop and uncropped 16:9 widescreen video on mobile, paired with an animated rotating `KARUSEL AUTO SPA` circular badge, vertical outlined watermark, and minimalist studio metrics (`10+ Years Experience`, `50,000+ Vehicles Detailed`, `4.9 Google Reviews`).
- **360° Scroll-Driven Vehicle Showcase**: Real-time Three.js WebGL studio with procedural red-orange HDRI reflections, glowing circular turntable, industrial studio light bars, and GSAP `ScrollTrigger` scrub animation mapped directly to vertical scroll (`0° → 360°`) with responsive FOV camera fitting and reduced-motion support.
- **Brand Trust Marquee**: Seamless looping marquee of official automotive brand SVG logos inside bordered white cards.
- **Interactive Services, Gallery & Booking**: Filterable service packages by category and vehicle class (`COMPACT`, `SEDAN`, `SUV`, `VAN`), before/after comparison slider, studio video showcase, VIP club cards, and quick appointment modal.
- **Production IIS / MonsterASP.NET Ready**: Includes `public/web.config` with SPA URL rewrite rules, `.glb`/`.wasm`/`.mp4`/`.svg` MIME mappings, compression, and security headers.

---

## Tech Stack

- **Frontend**: React 19, Vite 8, Tailwind CSS 3, React Router 7
- **3D & Motion**: Three.js (`GLTFLoader` + `DRACOLoader` + `PMREMGenerator`), GSAP (`ScrollTrigger`), Framer Motion, Lenis Smooth Scroll
- **Typography & Icons**: Exo 2 (Google Fonts), Lucide React
- **Hosting**: MonsterASP.NET (Windows IIS) — [https://karusel-auto-spa.runasp.net/](https://karusel-auto-spa.runasp.net/)

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Deployment (MonsterASP.NET / IIS)

1. Run `npm run build` to generate the optimized production bundle in `dist/` (including `web.config`).
2. Upload the contents of `dist/` directly into your MonsterASP `wwwroot/` directory.
3. Visit the live deployment at **[https://karusel-auto-spa.runasp.net/](https://karusel-auto-spa.runasp.net/)**.
