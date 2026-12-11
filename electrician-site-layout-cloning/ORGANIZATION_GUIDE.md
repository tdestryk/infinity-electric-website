# Website Organization & Setup Guide

## 📂 Directory Structure Overview

```
electrician-site-layout-cloning/
├── app/                          # Next.js App Router - all pages
│   ├── layout.tsx                # Root layout (header, footer, metadata)
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Global styles with custom theme colors
│   ├── api/                      # Backend API routes
│   │   └── contact/              # Contact form submission endpoint
│   ├── about/
│   │   └── page.tsx              # About & contact page with form
│   ├── residential/
│   │   └── page.tsx              # Residential services detail page
│   └── commercial/
│       └── page.tsx              # Commercial services detail page
│
├── components/                   # Reusable React components
│   ├── header.tsx                # Main navigation with mobile menu
│   ├── footer.tsx                # Footer with contact info
│   ├── hero.tsx                  # Hero section component
│   ├── trust-section.tsx         # Trust badges section
│   ├── services-section.tsx      # Service cards grid
│   ├── why-choose-us.tsx         # Features/benefits section
│   ├── testimonials.tsx          # Customer testimonials
│   ├── cta-band.tsx              # Call-to-action banner
│   ├── contact-form.tsx          # Quote request form (with server action)
│   └── ui/                       # shadcn/ui components
│
├── lib/                          # Utility functions
│   ├── utils.ts                  # Helper utilities
│   └── db.ts                     # Database/API utilities (if needed)
│
├── public/                       # Static assets
│   ├── logo.png                  # Company logo
│   └── other icons & images
│
├── package.json                  # Dependencies (React 19, Next.js 16, Tailwind)
├── tsconfig.json                 # TypeScript configuration
├── next.config.mjs               # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS config
├── postcss.config.mjs            # PostCSS config
├── components.json               # shadcn/ui config
│
└── README_WEBSITE.md             # Website documentation
```

## 🎯 Key Design Decisions

### 1. **App Router (Next.js 16)**
- Uses modern App Router instead of Pages Router
- Server Components by default (better performance)
- Incremental Static Regeneration (ISR) for fast updates
- Dynamic rendering for API routes

### 2. **Component Organization**
```
├── Page Components     (app/**/*.tsx)       - Full pages with metadata
├── Layout Component    (app/layout.tsx)     - Shared layout (header, footer)
├── Reusable Components (components/*.tsx)   - Used across pages
└── UI Components       (components/ui/*)    - shadcn/ui primitives
```

### 3. **Styling Strategy**
- **Global CSS** (`app/globals.css`) - Theme colors, responsive utilities
- **CSS Custom Properties** - Easy theming (--p, --g, --tx, etc.)
- **Tailwind CSS** - Utility classes for rapid development
- **CSS Flexbox/Grid** - Modern layout techniques
- **Mobile-First** - Optimized for mobile, enhanced on desktop

### 4. **Color Palette**
```css
--p:   #8b00ff    /* Purple - primary/accent */
--g:   #a6ff00    /* Green - highlights/CTAs */
--tx:  #f3eefc    /* Text - main color */
--mu:  #b8aed0    /* Muted - secondary text */
--ink: #000       /* Black - background */
--panel: #14101d  /* Dark panel - card backgrounds */
--line: #2a2140   /* Border color */
```

## 🔄 Data Flow & State Management

### Pages (SSR/SSG)
```
page.tsx → components → styled output → user
```

### Forms (Server Action)
```
contact-form.tsx → (browser) → submit → app/api/contact/route.ts → database
```

### Mobile Menu
```
header.tsx (client component) → state (menuOpen) → nav class "open"
```

## 📄 Routing Structure

```
/                    → Home page (all services preview)
/residential         → Residential services detail
/commercial          → Commercial services detail
/about               → About company + contact form + #quote anchor
/api/contact         → Backend endpoint for contact form submission
```

## 🎨 Customization Checklist

### Before Launch
- [ ] Update phone number (search for "000-0000")
- [ ] Update email (search for "info@YOURDOMAIN.com")
- [ ] Update company license number if different
- [ ] Add real customer testimonials
- [ ] Add company/team photos
- [ ] Update service descriptions
- [ ] Configure contact form backend
- [ ] Add analytics (Vercel Analytics included)
- [ ] Set up email/SMS notifications for quotes

### Files to Modify
1. **Brand Colors** - `app/globals.css` (CSS variables at top)
2. **Company Info** - `components/header.tsx`, `components/footer.tsx`
3. **Content** - Individual page files in `app/`
4. **Services** - `components/services-section.tsx`
5. **Why Choose** - `components/why-choose-us.tsx`

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import repository to [vercel.com](https://vercel.com)
3. Deploy automatically on each push
4. Auto HTTPS, analytics, etc.

### Option 2: Self-Hosted
```bash
# Build
pnpm run build

# Start production server
pnpm start

# Or use Docker/systemd/etc.
```

### Option 3: Static Export (for traditional hosting)
Add to `next.config.mjs`:
```js
export const output = 'export'
```
Then use `pnpm run build` and upload the `out/` folder.

## 📊 Performance Optimizations

✅ **Built-in Optimizations:**
- Static pre-rendering (pages generated at build time)
- Code splitting (separate bundles per route)
- Image optimization (`next/image`)
- Font optimization (Google Fonts via `@import`)
- CSS minification
- JavaScript minification

## 🔒 Security Considerations

✅ **Implemented:**
- HTTPS ready (Vercel auto-enables)
- No sensitive data in source
- Form validation & sanitization (in contact-form.tsx)
- Privacy notice on contact page

⚠️ **Todo:**
- Set up environment variables for API keys
- Configure CORS if needed
- Implement rate limiting on contact form
- Add honeypot field to prevent spam

## 🧪 Testing

### Manual Testing
```bash
# Development with live reload
pnpm run dev

# Test all pages in browser:
# - http://localhost:3000/
# - http://localhost:3000/residential
# - http://localhost:3000/commercial
# - http://localhost:3000/about
```

### Production Preview
```bash
pnpm run build
pnpm start
# Visit http://localhost:3000
```

### Mobile Testing
- Use browser DevTools device emulation
- Test on real devices if possible
- Check mobile menu (< 800px)
- Verify touch targets are 44px+ minimum

## 📱 Responsive Breakpoints

```css
/* Mobile-first approach */
< 800px   → Single column, mobile menu, bottom action bar
≥ 800px   → Multi-column, desktop nav, hover effects
```

## 🔗 Important Links

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **shadcn/ui**: https://ui.shadcn.com
- **Vercel Deployment**: https://vercel.com/docs

## 📞 Quick Reference - What to Update

| Item | File | Line |
|------|------|------|
| Phone Number | Multiple | Search for "000-0000" |
| Email | Multiple | Search for "YOURDOMAIN" |
| Company Name | `globals.css` | CSS variables |
| Services List | `app/residential/page.tsx`, `app/commercial/page.tsx` | Service descriptions |
| Testimonials | `components/testimonials.tsx` | Blockquote content |
| Logo | `public/logo.png` | 54px height recommended |
| Colors | `app/globals.css` | CSS custom properties |

## 💡 Common Tasks

### Add a New Page
1. Create folder: `app/new-page/`
2. Create file: `app/new-page/page.tsx`
3. Import components
4. Add link in `components/header.tsx`

### Change Colors
1. Edit `app/globals.css` `:root { ... }`
2. Update `--p`, `--g`, `--tx`, etc.
3. Rebuild: `pnpm run build`

### Update Service List
1. Edit `components/services-section.tsx`
2. Or individual pages in `app/residential/` and `app/commercial/`
3. Rebuild and test

### Add Analytics
Already included: Vercel Analytics
- Auto-enabled in production
- View at Vercel dashboard

## ✅ Quality Checklist Before Launch

- [ ] All links working
- [ ] Mobile menu works
- [ ] Forms submit correctly
- [ ] Contact form backend configured
- [ ] All pages load quickly
- [ ] No console errors
- [ ] SEO tags look good (meta descriptions)
- [ ] Team photos/testimonials added
- [ ] Phone number and email updated
- [ ] License number correct
- [ ] SSL certificate active
- [ ] Analytics configured
- [ ] Backup created

---

**Version**: 1.0  
**Last Updated**: December 2026  
**Tech Stack**: Next.js 16, React 19, Tailwind CSS, TypeScript
