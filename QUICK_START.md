# Travel Lab — Quick Start Guide

Welcome to your complete Travel Lab website and brand kit! Here's everything you need to know to get started.

---

## 📁 What You Have

### ✅ Complete Static Website
- **5 HTML pages** (Home, About, Services, Insights, Contact)
- **Fully responsive** design (mobile, tablet, desktop)
- **Premium dark aesthetic** with editorial layouts
- **No dependencies** — just open in a browser

### ✅ Brand Identity System
- **Complete brand guide** (BRAND_GUIDE.md)
- **Color palette** with hex codes
- **Typography system** (Cormorant Garamond + Inter)
- **Imagery guidelines** (architectural, abstract, moody)
- **PowerPoint template instructions** (PPT_TEMPLATE_NOTES.md)

### ✅ Developer-Ready
- **Clean, semantic HTML5**
- **Modern CSS** with custom properties (design tokens)
- **Vanilla JavaScript** (minimal, no frameworks)
- **Easy to adapt** to Webflow or WordPress

---

## 🚀 Getting Started in 3 Steps

### Step 1: View the Website
1. Navigate to the project folder
2. Double-click `index.html` to open in your browser
3. Click through all pages to explore the design

### Step 2: Replace Placeholder Images
All images are currently SVG placeholders. Replace with high-quality photos:
- `assets/img/placeholder-hero.jpg` → Dark architectural hero image
- `assets/img/placeholder-architecture-1.jpg` → Geometric building detail
- `assets/img/placeholder-architecture-2.jpg` → Textured facade
- `assets/img/placeholder-texture.jpg` → Material close-up
- `assets/img/placeholder-founder.jpg` → Professional founder portrait

**Where to find images:**
- [Unsplash](https://unsplash.com/s/photos/architecture) (free, high-quality)
- [Pexels](https://www.pexels.com/search/abstract/) (free)
- Commission custom photography

### Step 3: Update Content
Edit the HTML files to replace sample content:
- **Contact email**: Change `hello@travellab.advisory` to your real email
- **About page**: Update founder name, bio, and credentials
- **Services page**: Refine service descriptions
- **Insights page**: Add real case studies
- **Footer**: Update social links

---

## 🎨 Brand Colors (Quick Reference)

Copy these hex codes for use in other tools:

| Color Name      | Hex Code  | Usage                          |
|-----------------|-----------|--------------------------------|
| Deep Charcoal   | `#0D0D0D` | Primary background             |
| Charcoal Alt    | `#1A1A1A` | Secondary background           |
| Warm Surface    | `#2A2622` | Cards, elevated surfaces       |
| Metallic Copper | `#B8936B` | Accent, CTAs, highlights       |
| Off-White       | `#F5F5F0` | Primary text                   |
| Cool Gray       | `#9B9B98` | Secondary text                 |

---

## 📝 Typography (Quick Reference)

**Headlines:** Cormorant Garamond (serif)
- Google Fonts: [Download here](https://fonts.google.com/specimen/Cormorant+Garamond)
- Weights: SemiBold (600), Bold (700)

**Body Copy:** Inter (sans-serif)
- Google Fonts: [Download here](https://fonts.google.com/specimen/Inter)
- Weights: Regular (400), Medium (500), SemiBold (600)

---

## 🛠️ Customisation Tips

### Change Colors
Open `assets/css/styles.css` and edit the `:root` variables:
```css
:root {
    --color-accent: #B8936B;  /* Change this to any color */
}
```

### Adjust Spacing
Increase or decrease section padding:
```css
:root {
    --spacing-lg: 4rem;  /* Make bigger for more space */
}
```

### Update Fonts
1. Change Google Fonts link in each HTML `<head>`
2. Update CSS variables:
```css
:root {
    --font-display: 'Your Serif Font', serif;
    --font-body: 'Your Sans Font', sans-serif;
}
```

---

## 🌐 Deployment Options

### Quick Deploy (Static)
1. **Netlify** (easiest):
   - Drag and drop the project folder
   - Get a live URL in seconds
   - Free SSL certificate included

2. **Vercel**:
   - Connect to GitHub repo
   - Auto-deploy on every commit

3. **GitHub Pages**:
   - Push to GitHub
   - Enable in repository settings

### CMS Integration
- **Webflow**: Follow guide in README.md (section "Adapting to Webflow")
- **WordPress**: Follow guide in README.md (section "Adapting to WordPress")

---

## 📧 Contact Form Setup

The contact form currently shows an alert on submit. To make it functional:

**Option 1: Netlify Forms** (easiest)
1. Deploy to Netlify
2. Add `netlify` attribute to `<form>` tag
3. Netlify handles submissions automatically

**Option 2: Formspree**
1. Sign up at [formspree.io](https://formspree.io)
2. Update form `action` attribute with Formspree endpoint

**Option 3: Custom Backend**
1. Create API endpoint (Node.js, Python, PHP)
2. Update `assets/js/main.js` form handler
3. Send data via fetch/axios

---

## 📊 Analytics Setup

### Google Analytics
Add to every HTML page before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Replace `GA_MEASUREMENT_ID` with your tracking ID.

---

## ✅ Pre-Launch Checklist

Before going live, ensure you've:

- [ ] Replaced all placeholder images with real photos
- [ ] Updated contact email addresses
- [ ] Customized About page with real founder info
- [ ] Added real case studies to Insights page
- [ ] Tested all links and navigation
- [ ] Set up contact form submissions
- [ ] Added Google Analytics (optional)
- [ ] Tested on mobile, tablet, and desktop
- [ ] Checked all pages in different browsers
- [ ] Optimized images (compressed, WebP format)
- [ ] Updated meta descriptions for SEO
- [ ] Set up custom domain
- [ ] Enabled SSL certificate
- [ ] Created 404 error page (optional)

---

## 📚 Documentation Reference

| Document                  | What It Contains                                      |
|---------------------------|-------------------------------------------------------|
| **README.md**             | Project overview, customisation, deployment guide     |
| **BRAND_GUIDE.md**        | Complete brand guidelines (colors, typography, voice) |
| **PPT_TEMPLATE_NOTES.md** | Instructions for PowerPoint template                  |
| **This file**             | Quick start guide and checklists                      |

---

## 🆘 Need Help?

### Common Issues

**Q: Images aren't showing**
A: Make sure image paths are correct. They should be `assets/img/filename.jpg` (relative path).

**Q: Fonts look different**
A: Check internet connection—fonts load from Google Fonts. Or download and host locally.

**Q: Mobile menu not working**
A: Ensure `assets/js/main.js` is properly linked in HTML.

**Q: Colors look different**
A: Check browser (some browsers handle dark mode differently). Use Chrome DevTools to inspect.

### Resources
- [HTML/CSS Reference](https://developer.mozilla.org/en-US/)
- [Google Fonts](https://fonts.google.com)
- [Unsplash (Images)](https://unsplash.com)
- [Can I Use (Browser Support)](https://caniuse.com)

---

## 🎯 Next Steps

1. **Immediate**: Replace placeholder images and content
2. **Week 1**: Deploy to Netlify or Vercel
3. **Week 2**: Set up contact form and analytics
4. **Month 1**: Create real case studies and insights content
5. **Quarter 1**: Consider migration to Webflow/WordPress if needed

---

## 💼 Brand Assets Needed (Future)

To complete the brand identity, consider commissioning:
- [ ] Professional architectural photography (3–5 hero images)
- [ ] Editorial founder portrait (monochrome, high-quality)
- [ ] Custom logo design (optional—currently text-based)
- [ ] Icon set (minimal, geometric)
- [ ] PowerPoint template (follow PPT_TEMPLATE_NOTES.md)
- [ ] Email signature template
- [ ] Business card design

---

## 🚀 Launch Announcement Template

When ready to launch, use this messaging:

**LinkedIn Post:**
```
Excited to introduce Travel Lab—a boutique advisory practice focused on commercial strategy, enterprise transformation, and partnership optimisation across the ANZ travel ecosystem.

We work with airlines, insurers, and travel brands to deliver one thing: outcomes that matter.

No transformation theatre. No corporate bloat. Just strategy that moves faster than the market.

Learn more: [your-domain.com]

#TravelIndustry #CommercialStrategy #Transformation #ANZ
```

**Email Announcement:**
```
Subject: Introducing Travel Lab

[Recipient Name],

I'm excited to share that I've launched Travel Lab—a boutique advisory practice focused on commercial strategy and enterprise transformation across the ANZ travel ecosystem.

We partner with airlines, insurers, and travel brands to deliver fast, premium execution on the transformations that matter most.

If you're navigating commercial strategy, partnership optimisation, or enterprise change, let's talk.

Visit: [your-domain.com]
Book a strategy session: [your-domain.com/contact]

Best,
[Your Name]
```

---

**Ready to launch? You've got everything you need. Good luck! 🚀**

---

*Last updated: November 2025*
