# Celebrate Life Events - Website

Professional entertainment and event services website built with Next.js 14, Tailwind CSS, and Framer Motion.

## 🎉 Features

- **Celebration-Focused Design**: Vibrant, energetic design with purple/gold color scheme
- **6 Complete Pages**: Home, Services, Weddings, Gallery, About, Booking
- **Fully Responsive**: Perfect experience on mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion for engaging user experience
- **SEO Optimized**: Built with Next.js for optimal search engine performance
- **Event Booking Form**: Comprehensive form for event inquiries

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🛠️ Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Run Development Server**
```bash
npm run dev
```

3. **Open Browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
celebrate-life-events/
├── app/
│   ├── page.tsx              # Home page
│   ├── services/
│   │   └── page.tsx          # Services page (DJ, planning, equipment)
│   ├── weddings/
│   │   └── page.tsx          # Weddings page (dedicated wedding info)
│   ├── gallery/
│   │   └── page.tsx          # Gallery page (event photos)
│   ├── about/
│   │   └── page.tsx          # About page (DJOV story, Kirk & Sidney)
│   ├── booking/
│   │   └── page.tsx          # Booking page (event inquiry form)
│   ├── layout.tsx            # Root layout with nav & footer
│   └── globals.css           # Global styles
├── components/
│   ├── Navigation.tsx        # Header navigation
│   └── Footer.tsx            # Footer component
├── public/
│   └── images/               # Place images here
└── package.json
```

## 🎨 Brand Identity

**Color Palette:**
- Primary Purple: #a855f7 (vibrant, celebratory)
- Secondary Gold: #f59e0b (warm, excellence)
- Accent Coral: #ff6b6b (energy)

**Typography:**
- Headings: Poppins (energetic, modern)
- Body: Inter (readable, clean)

**Vibe:**
- High energy & joyful
- Celebration-centered
- Caribbean/African cultural fusion
- Faith-aligned but vibrant

## 🎯 Customization Guide

### 1. Replace Placeholder Content

**Images**: Add your photos to `public/images/` and update placeholders in:
- Home page hero and DJOV section
- Services page service images
- Weddings page couple photos
- Gallery page event photos
- About page DJOV/Kirk & Sidney photos

**Contact Information**: Update in `components/Footer.tsx` and `app/booking/page.tsx`:
- Phone number
- Email address
- Social media links
- Service area

### 2. Configure Booking Form

**Using Formspree (Recommended):**

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Get your form ID
4. Update `app/booking/page.tsx` line 35-39:

```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})

if (response.ok) {
  setStatus('success')
} else {
  setStatus('error')
}
```

### 3. Update Service Packages & Pricing

Edit package pricing in:
- `app/services/page.tsx` - DJ packages
- `app/weddings/page.tsx` - Wedding packages

### 4. Add Logo

Replace placeholder logo in:
- `components/Navigation.tsx` (lines 19-26)
- `components/Footer.tsx` (lines 11-19)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```

2. **Deploy on Vercel**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Vercel auto-detects Next.js
- Click "Deploy"
- Live in ~2 minutes!

### Custom Domain Setup

1. Purchase domain (e.g., celebratelifeevents.com)
2. Add domain in Vercel dashboard
3. Update DNS records
4. SSL automatically configured

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Page-by-Page Overview

### Home Page
- Hero with celebration energy
- Services overview (DJ, Planning, Equipment, Counseling)
- Why choose us section
- DJOV Music Productions feature
- Testimonials
- CTA section

### Services Page
- DJOV Music Productions details
- DJ service packages (Classic, Premium, Luxury)
- Equipment & lighting rental
- Event planning services
- Pre-marital counseling

### Weddings Page
- Wedding-specific hero
- Why couples choose us
- Wedding packages with pricing
- Wedding day timeline
- FAQ section

### Gallery Page
- Event categories
- Featured event showcases
- Video highlights section
- Client testimonials

### About Page
- Company story
- DJOV brand history
- Kirk & Sidney Reynolds bio
- Values & principles
- Company timeline

### Booking Page
- Comprehensive event inquiry form
- Contact information
- Services selection
- Budget ranges
- "What happens next" section

## 🎨 Design Features

- Gradient backgrounds (purple to gold)
- Smooth scroll animations
- Hover effects on cards
- Responsive navigation with mobile menu
- Social media integration
- Professional imagery placeholders

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🆘 Troubleshooting

**Issue**: Module not found errors
**Solution**: Run `npm install` again

**Issue**: Port 3000 already in use
**Solution**: `npm run dev -- -p 3001`

**Issue**: Images not loading
**Solution**: Ensure images are in `public/images/` directory

**Issue**: Form not submitting
**Solution**: Configure Formspree or EmailJS endpoint

## 📄 License

Private project for Celebrate Life Events.

## 🤝 Support

For technical support:
- Email: celebrate@celebratelifeevents.com
- Phone: (203) 555-0456

---

**Managed by Kirk & Sidney Holdings**
