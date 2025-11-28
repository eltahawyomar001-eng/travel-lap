# Travel Lab — Website & Brand Kit

Premium static website and brand identity for a boutique advisory business focused on the ANZ travel ecosystem.

---

## Overview

This repository contains a complete **static website** and **brand kit** for Travel Lab—a boutique advisory business specialising in commercial strategy, enterprise transformation, change management, and partnership optimisation across the ANZ travel sector.

The website is built with **HTML, CSS, and vanilla JavaScript** (no frameworks or build tools required), designed to be fast, responsive, and easily adaptable to platforms like Webflow or WordPress.

---

## What's Included

### Website Files
- `index.html` — Home page
- `about.html` — About page (founder profile, philosophy, approach)
- `services.html` — Services page (four core service areas)
- `insights.html` — Case studies and insights index + article template
- `contact.html` — Contact page with form

### Assets
- `/assets/css/styles.css` — Complete stylesheet with design tokens, components, and responsive layouts
- `/assets/js/main.js` — Navigation toggle, smooth scroll, form handling
- `/assets/img/` — Placeholder images (replace with high-quality architectural/abstract imagery)

### Brand Documentation
- `BRAND_GUIDE.md` — Comprehensive brand guidelines (personality, colors, typography, imagery, voice)
- `PPT_TEMPLATE_NOTES.md` — Instructions for creating PowerPoint presentation templates
- `README.md` — This file (project overview and adaptation guide)

---

## Design Principles

### Visual Direction
- **Dark, luxe, moody** aesthetic with deep charcoal backgrounds
- **High-contrast serif headlines** (Cormorant Garamond) + **clean sans-serif body** (Inter)
- **Metallic copper accent** for CTAs and highlights
- **Architectural and abstract imagery** (no cliché travel stock photos)
- **Editorial layouts** with generous negative space and multi-column grids

### Brand Personality
- **Archetype:** The Disruptor
- **Tone:** Direct, intelligent, commercially sharp, outcome-led
- **No corporate jargon or fluff**—tight, high-performance language

---

## Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties (design tokens), flexbox, grid, transitions
- **Vanilla JavaScript** — Minimal JS for navigation and interactions
- **Google Fonts** — Cormorant Garamond (serif), Inter (sans-serif)

**No build tools, no dependencies, no frameworks.**

---

## Getting Started

### 1. Clone or Download
Download this repository to your local machine.

### 2. Open in Browser
Simply open `index.html` in your web browser—no server required.

### 3. Customise Content
- Replace placeholder text with real content
- Update contact email addresses
- Swap placeholder images with high-quality branded imagery

### 4. Replace Images
Replace the following placeholders in `/assets/img/`:
- `placeholder-hero.jpg` — Hero background (abstract architectural)
- `placeholder-architecture-1.jpg` — Architectural detail
- `placeholder-architecture-2.jpg` — Textured building facade
- `placeholder-texture.jpg` — Material close-up
- `placeholder-founder.jpg` — Founder portrait (monochrome, editorial)

**Recommended sources:**
- [Unsplash](https://unsplash.com) — Architecture, abstract, textures
- [Pexels](https://www.pexels.com) — Modern interiors, minimal
- Custom photography — Commission editorial-style shoot

---

## Customisation Guide

### Updating Colors
All colors are defined as CSS custom properties in `/assets/css/styles.css`:

```css
:root {
    --color-bg: #0D0D0D;              /* Deep charcoal background */
    --color-bg-alt: #1A1A1A;          /* Alternate background */
    --color-surface: #2A2622;         /* Card surfaces */
    --color-accent: #B8936B;          /* Metallic copper accent */
    --color-text-primary: #F5F5F0;    /* Off-white text */
    --color-text-muted: #9B9B98;      /* Cool gray text */
}
```

Update these values to change the entire color scheme.

### Updating Typography
Font families are also defined as custom properties:

```css
:root {
    --font-display: 'Cormorant Garamond', serif;  /* Headlines */
    --font-body: 'Inter', sans-serif;             /* Body copy */
}
```

To use different fonts:
1. Update the Google Fonts link in each HTML file's `<head>`
2. Update the CSS custom properties above
3. Ensure fallback fonts are appropriate

### Updating Spacing
Spacing values follow a consistent scale:

```css
:root {
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 2rem;
    --spacing-lg: 4rem;
    --spacing-xl: 6rem;
    --spacing-xxl: 8rem;
}
```

Adjust these for tighter or more generous layouts.

---

## Adapting to Webflow

### Step 1: Set Up Global Styles
1. Create a new Webflow project
2. Go to **Style Manager** → **Variables**
3. Create color variables matching the CSS custom properties
4. Set up typography styles (H1–H6, Body, Label)

### Step 2: Build Layouts
1. Use Webflow's **Grid** and **Flexbox** for layouts
2. Recreate sections from HTML (hero, value pillars, services, etc.)
3. Apply global styles and spacing consistently

### Step 3: Set Up CMS
1. Create a **Collection** for "Insights" or "Case Studies"
2. Add fields:
   - Title (Text)
   - Category (Option: Case Study, Insight)
   - Excerpt (Textarea)
   - Body (Rich Text)
   - Featured Image (Image)
   - Date (Date)
   - Slug (auto-generated)
3. Design **Collection Template** for individual articles

### Step 4: Add Interactions
1. Use Webflow's interaction panel for hover effects
2. Keep interactions subtle (lift, fade, glow)
3. Test on multiple breakpoints

### Step 5: SEO & Meta Tags
1. Set page titles and meta descriptions
2. Add Open Graph images
3. Set up 301 redirects if migrating from static site

---

## Adapting to WordPress

### Step 1: Choose a Theme
Use a minimal, flexible theme:
- **GeneratePress** (lightweight, customisable)
- **Kadence** (Gutenberg-optimised)
- **Astra** (fast, developer-friendly)

Alternatively, build a custom theme from scratch.

### Step 2: Add Custom CSS
1. Go to **Appearance** → **Customise** → **Additional CSS**
2. Paste the contents of `/assets/css/styles.css`
3. Adjust selectors to match WordPress theme structure

### Step 3: Create Pages
1. Create pages: Home, About, Services, Insights, Contact
2. Use Gutenberg blocks or page builder (Elementor, Oxygen)
3. Replicate layouts from HTML files

### Step 4: Set Up Custom Post Types
1. Install **Custom Post Type UI** plugin
2. Create "Insights" post type with fields:
   - Category (taxonomy: Case Study, Insight)
   - Excerpt
   - Featured Image
   - Body content
3. Create archive template for insights listing
4. Create single post template for individual articles

### Step 5: Forms & Contact
1. Install **WPForms** or **Contact Form 7**
2. Recreate contact form with validation
3. Integrate with email service (SMTP, SendGrid)
4. Optional: Add CRM integration (HubSpot, Salesforce)

### Step 6: SEO
1. Install **Yoast SEO** or **Rank Math**
2. Configure meta titles, descriptions, Open Graph tags
3. Set up XML sitemap and submit to Google Search Console

---

## Performance Optimisation

### Images
- **Compress images** before upload (use [TinyPNG](https://tinypng.com) or [ImageOptim](https://imageoptim.com))
- **Use modern formats** (WebP, AVIF) with fallbacks
- **Lazy load images** (add `loading="lazy"` attribute or use JS observer in `main.js`)

### CSS & JS
- **Minify CSS and JS** for production (use [cssnano](https://cssnano.co/) and [Terser](https://terser.org/))
- **Combine files** to reduce HTTP requests
- **Defer non-critical JS** (add `defer` attribute to script tags)

### Fonts
- **Use `font-display: swap`** to prevent invisible text during load
- **Subset fonts** to include only necessary characters (use [Google Webfonts Helper](https://gwfh.mranftl.com/fonts))

### Hosting
- **Use a CDN** (Cloudflare, Netlify, Vercel) for static assets
- **Enable Gzip/Brotli compression**
- **Set cache headers** for static resources

---

## Deployment

### Static Hosting
Deploy to any static hosting platform:

**Netlify:**
1. Drag and drop the project folder
2. Set up custom domain
3. Configure form handling (Netlify Forms)

**Vercel:**
1. Import project from Git
2. Set build command (none needed for static site)
3. Deploy and configure domain

**GitHub Pages:**
1. Push to GitHub repository
2. Enable GitHub Pages in settings
3. Set custom domain (optional)

**AWS S3 + CloudFront:**
1. Upload files to S3 bucket
2. Configure bucket for static website hosting
3. Set up CloudFront distribution for CDN

### WordPress Hosting
- **Managed WordPress:** WP Engine, Kinsta, Flywheel
- **Shared hosting:** SiteGround, Bluehost (with caching)
- **VPS:** DigitalOcean, Linode (with server management)

---

## Browser Support

This website supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Graceful degradation** for older browsers (IE11 not supported).

---

## Accessibility

The website follows basic accessibility best practices:
- **Semantic HTML** (header, nav, main, section, article, footer)
- **ARIA labels** on interactive elements (navigation toggle)
- **High contrast** text and backgrounds (WCAG AA compliant)
- **Keyboard navigation** (all interactive elements focusable)
- **Alt text** placeholders for images (update with descriptive text)

**To improve further:**
- Run [Lighthouse](https://developers.google.com/web/tools/lighthouse) audit
- Test with screen readers (NVDA, JAWS, VoiceOver)
- Add skip-to-content link for keyboard users

---

## Maintenance & Updates

### Regular tasks:
- **Update content** (case studies, insights, services)
- **Refresh imagery** (replace placeholders with high-quality assets)
- **Review analytics** (Google Analytics, Hotjar) to optimise UX
- **Check performance** (PageSpeed Insights, GTmetrix)
- **Update dependencies** (if migrating to Webflow/WordPress)

### Annual tasks:
- **Review brand guidelines** and update if needed
- **Audit SEO** and refresh meta descriptions
- **Update copyright year** in footer
- **Refresh case studies** with recent work

---

## Support & Questions

For questions about the website, brand guidelines, or customisation support:

**Email:** hello@travellab.advisory  
**LinkedIn:** [linkedin.com/company/travellab](https://linkedin.com/company/travellab)

---

## License

This website and brand kit are proprietary to **Travel Lab**. All rights reserved.

For usage permissions or licensing inquiries, contact hello@travellab.advisory.

---

## Credits

**Design & Development:** Built with care for Travel Lab  
**Fonts:** [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) & [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts  
**Placeholder Images:** Replace with [Unsplash](https://unsplash.com) or custom photography

---

**Version 1.0** — November 2025  
Travel Lab Website & Brand Kit
