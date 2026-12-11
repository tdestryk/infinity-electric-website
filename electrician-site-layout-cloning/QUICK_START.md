# Quick Start Guide - Infinity Electric Website

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd electrician-site-layout-cloning
pnpm install
```

### Step 2: Start Development Server
```bash
pnpm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: Explore the Website
- **Home**: http://localhost:3000/
- **Residential**: http://localhost:3000/residential
- **Commercial**: http://localhost:3000/commercial
- **About/Contact**: http://localhost:3000/about

---

## ✏️ Customizing Your Website (Priority Order)

### 1️⃣ Update Company Contact Info (5 min)
**Files to edit:**
- `components/header.tsx` - Line with phone number
- `components/footer.tsx` - Lines with phone, email
- Search entire project for `"000-0000"` and `"YOURDOMAIN"`

**Changes needed:**
```bash
# Replace these everywhere:
(000) 000-0000      →  Your actual phone
info@YOURDOMAIN.com →  Your actual email
```

### 2️⃣ Update Brand Colors (5 min)
**File:** `app/globals.css` (top of file)
```css
:root {
  --p:   #8b00ff;    /* Change this to your primary color */
  --g:   #a6ff00;    /* Change this to your accent color */
  --tx:  #f3eefc;    /* Text color */
  /* ... etc ... */
}
```

### 3️⃣ Customize Service Descriptions (10 min)
**Files:**
- `components/services-section.tsx` - Main services preview
- `app/residential/page.tsx` - Residential service details
- `app/commercial/page.tsx` - Commercial service details

Just edit the text and descriptions to match your services!

### 4️⃣ Add Testimonials (10 min)
**File:** `components/testimonials.tsx`
```tsx
<blockquote className="quote">
  <p>"Your actual customer review here"</p>
  <cite>Customer Name, City</cite>
</blockquote>
```

### 5️⃣ Replace Logo (5 min)
1. Put your logo file at: `public/logo.png`
2. Must be at least 54px height
3. Preferably PNG with transparency

### 6️⃣ Add Team Photos (10 min)
**File:** `app/about/page.tsx`
- Replace the `.ph` placeholder div with actual photos
- Recommended: 4:5 aspect ratio, 500x625px minimum

---

## 📋 Specific Customizations

### Change Page Titles & Meta Descriptions
Each page has metadata at the top:
```typescript
export const metadata: Metadata = {
  title: 'Your Custom Title',
  description: 'Your custom description for SEO',
}
```

### Update the Hero Section
**File:** `components/hero.tsx`
```tsx
<h1>Your headline here</h1>
<p className="lead">Your value proposition here</p>
```

### Modify Service Cards
**File:** `components/services-section.tsx`
```tsx
<h3>Your Service Name</h3>
<p>Your service description</p>
```

### Update "Why Choose Us" Section
**File:** `components/why-choose-us.tsx`
Add or modify benefit boxes:
```tsx
<div>
  <h3>Your Benefit Title</h3>
  <p>Your benefit description</p>
</div>
```

---

## 🔧 Development Features

### Live Reload
Every time you save a file, the browser auto-refreshes.

### TypeScript
The project uses TypeScript for type safety. If you see red squiggles, the error will also show when you build.

### Mobile Testing
Press `F12` → `Ctrl+Shift+M` (or `Cmd+Shift+M` on Mac) to toggle mobile view in your browser.

---

## 🏗️ Building for Production

### Build the Project
```bash
pnpm run build
```

### Run Production Version Locally
```bash
pnpm start
```

### Deploy to Vercel (Easiest)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"
6. That's it! Automatic deployments on every push.

---

## 📂 File Structure Quick Reference

```
app/
├── page.tsx           ← Home page content
├── layout.tsx         ← Header & footer (every page)
├── globals.css        ← Colors & styles
├── about/page.tsx     ← About & contact form page
├── residential/page.tsx  ← Residential services page
└── commercial/page.tsx   ← Commercial services page

components/
├── header.tsx         ← Navigation menu
├── footer.tsx         ← Footer info
├── hero.tsx           ← Hero section
├── services-section.tsx  ← Service cards
└── ...other components

public/
└── logo.png           ← Your logo here
```

---

## ✅ Common Issues & Solutions

### Issue: Blank page or errors in console
**Solution:** 
1. Make sure you ran `pnpm install`
2. Try `pnpm run dev` again
3. Check the terminal for error messages

### Issue: Images not showing
**Solution:** 
1. Put image files in the `public/` folder
2. Import using Next.js Image: `<Image src="/filename" />`
3. Or HTML: `<img src="/filename" />`

### Issue: Styling looks weird
**Solution:**
1. The app uses a dark theme by default
2. If you want light theme, modify `app/globals.css`
3. Clear browser cache: `Ctrl+Shift+Delete`

### Issue: Phone number shows as link that doesn't work
**Solution:**
Make sure it's wrapped in proper `tel:` link:
```tsx
<a href="tel:+15555551234">Call Now</a>
```

---

## 🎓 Learning Resources

If you want to learn more about how things work:
- **Next.js**: https://nextjs.org/learn
- **React**: https://react.dev/learn
- **CSS**: https://developer.mozilla.org/en-US/docs/Web/CSS
- **Tailwind**: https://tailwindcss.com/docs

---

## 📞 Support & Next Steps

### After Customization
1. Test all pages on mobile and desktop
2. Click all links to make sure they work
3. Test the contact form
4. Use Google Search Console to submit sitemap
5. Set up Google Analytics
6. Configure automatic replies for contact form

### Before Launch
- Update business hours if applicable
- Set up contact form backend (database)
- Configure email notifications
- Add Google reviews link
- Test on real devices
- Set up SSL certificate (auto with Vercel)

---

## 🎉 You're Done!

Your website is ready to customize and deploy. Start with the Quick Customization section above, then explore the files to personalize everything.

**Happy coding!** 🚀

---

**Need Help?**
1. Check `ORGANIZATION_GUIDE.md` for detailed structure
2. Check `README_WEBSITE.md` for comprehensive docs
3. Review the Next.js documentation: https://nextjs.org/docs
