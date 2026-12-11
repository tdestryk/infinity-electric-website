# Infinity Electric Website

A modern, fully-functional website for Infinity Electric, a family-owned electrical services company in Denver and Lakewood, Colorado.

## 🏗️ Project Structure

```
app/
  ├── layout.tsx              # Root layout with metadata
  ├── page.tsx                # Home page
  ├── residential/page.tsx    # Residential services page
  ├── commercial/page.tsx     # Commercial services page
  ├── about/page.tsx          # About & contact page with quote form
  ├── api/                    # API routes (backend)
  └── globals.css             # Global styles

components/
  ├── header.tsx              # Navigation header with mobile menu
  ├── footer.tsx              # Footer with contact info & mobile bar
  ├── hero.tsx                # Hero section with CTA
  ├── trust-section.tsx       # Trust badges section
  ├── services-section.tsx    # Services overview cards
  ├── why-choose-us.tsx       # Why choose us section
  ├── testimonials.tsx        # Customer testimonials section
  ├── cta-band.tsx            # Call-to-action band
  ├── contact-form.tsx        # Quote request form
  └── ui/                     # Reusable UI components

public/
  ├── logo.png                # Company logo
  └── other assets
```

## 🎨 Design System

### Colors
- **Primary (Purple)**: `#8b00ff` - Main brand color
- **Accent (Lime Green)**: `#a6ff00` - Highlights and CTAs
- **Background (Black)**: `#000` - Dark mode
- **Panel**: `#14101d` - Card backgrounds
- **Text**: `#f3eefc` - Primary text color
- **Muted**: `#b8aed0` - Secondary text

### Typography
- **Display Font**: Fraunces (serif) for headings
- **Body Font**: DM Sans (sans-serif) for text
- **Font Sizes**: Responsive using CSS `clamp()`

## 📄 Pages

### 1. **Home Page** (`/`)
- Hero section with main value proposition
- Trust badges
- Services overview
- Why choose us section
- Customer testimonials
- Call-to-action band

### 2. **Residential Services** (`/residential`)
- Service-specific hero
- Detailed service list with descriptions
- Brand messaging
- CTA to contact

### 3. **Commercial Services** (`/commercial`)
- Service-specific hero
- Detailed service list with descriptions
- Brand messaging
- CTA to contact

### 4. **About & Contact** (`/about`)
- Company story and values
- Photo placeholder
- Multiple contact methods
- Contact form for quote requests
- Form is linked via `#quote` anchor

## 🧩 Key Components

### Header (`header.tsx`)
- Responsive navigation
- Mobile hamburger menu
- Dropdown for Services submenu
- Sticky positioning
- Call button

### Footer (`footer.tsx`)
- Company information
- Contact details (phone/email)
- Copyright notice
- Mobile action bar (fixed)

### Services Section (`services-section.tsx`)
- Two-column grid on desktop
- Links to detailed service pages
- Service cards with descriptions

### Contact Form (`contact-form.tsx`)
- Multi-field form for service requests
- Server-side submission
- Privacy notice
- Form validation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (package manager)

### Installation

```bash
cd electrician-site-layout-cloning
pnpm install
```

### Development

```bash
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm run build
pnpm start
```

## 🔧 Configuration

### Update Company Information
Edit the following files to customize for your business:

**Header/Footer Navigation:**
- `components/header.tsx` - Phone number, links
- `components/footer.tsx` - Contact info, copyright

**Content:**
- `components/hero.tsx` - Main headline
- `app/page.tsx` - Service descriptions
- `app/about/page.tsx` - Company story

**Metadata:**
- `app/layout.tsx` - Page titles, descriptions

### Email & Phone Setup
Update placeholders in:
- `components/header.tsx` - Phone number
- `components/footer.tsx` - Email and phone
- Contact form endpoints

## 📱 Responsive Design

The design is fully responsive with breakpoints at:
- **Mobile**: < 800px
  - Single column layout
  - Mobile hamburger menu
  - Fixed action bar at bottom
- **Desktop**: ≥ 800px
  - Multi-column layouts
  - Hover effects on navigation
  - Standard header

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for buttons and menus
- Keyboard navigation support
- Focus indicators
- Reduced motion support

## 📊 Styling Approach

**CSS Strategy:**
- CSS custom properties for theming
- Mobile-first responsive design
- CSS Grid and Flexbox layouts
- Smooth transitions and animations
- Dark mode optimized (though configurable)

**Tailwind CSS:**
- Utility classes where needed
- Custom theme variables
- PostCSS for nested styles

## 🔐 Security & Privacy

- Contact form data stored securely
- Privacy notice on contact page
- No sensitive data in URLs
- HTTPS ready

## 📈 SEO

- Semantic HTML
- Meta descriptions on all pages
- Structured data (schema.org)
- Mobile-friendly design
- Fast load times

## 🎯 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically on push

### Manual Deployment
```bash
pnpm run build
# Deploy the .next folder
```

## 🤝 Contributing

When updating the website:
1. Keep component names descriptive
2. Update metadata in page files
3. Test responsive design
4. Run build validation
5. Update this README if structure changes

## 📝 Notes

- Logo should be 54px height
- Contact form requires backend API
- Testimonials marked as "REPLACE" in components
- Phone number needs updating (currently placeholder)
- Email needs updating to actual domain

## 📞 Support

For questions about the website structure or deployment, refer to the Next.js documentation:
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
