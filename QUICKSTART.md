# 🚀 QUICK START - Celebrate Life Events Website

Get your celebration-focused website running in 5 minutes!

## ⚡ Fastest Path to Launch

### Step 1: Install Dependencies (2 minutes)

Open terminal in the `celebrate-life-events` folder:

```bash
npm install
```

### Step 2: Start Development Server (30 seconds)

```bash
npm run dev
```

### Step 3: Open in Browser

Go to: **http://localhost:3000**

**🎉 Your website is running!**

---

## 🎯 What You Have

✅ **Complete 6-page website:**
- **Home** - Celebration-focused hero, services, DJOV feature, testimonials
- **Services** - DJ packages, equipment rental, event planning, counseling
- **Weddings** - Dedicated wedding info, packages, timeline, FAQ
- **Gallery** - Event showcases, testimonials, video highlights
- **About** - DJOV story, Kirk & Sidney bio, values, timeline
- **Booking** - Comprehensive event inquiry form

✅ **Vibrant design:**
- Purple/gold celebration color scheme
- Energetic animations
- Caribbean/African fusion branding
- Responsive on all devices

✅ **Professional features:**
- Event booking form
- Service packages with pricing
- Social media integration
- SEO-optimized

---

## 📝 Next 3 Things To Do

### 1. Replace Placeholder Content (Priority 1)

**Images:**
- Add photos to `public/images/`
- DJOV performance photos
- Event photos
- Kirk & Sidney photo
- Dance floor moments

**Contact Info:**
Update in 2 files:
- `components/Footer.tsx` (lines 28-38)
- `app/booking/page.tsx` (lines 60-75)

Change:
- Phone: `(203) 555-0456` → Your number
- Email: `celebrate@celebratelifeevents.com` → Your email
- Social media links (Instagram, Facebook)

### 2. Configure Booking Form (Priority 2)

**Easiest Option - Formspree (Free):**

1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a form
3. Copy your form ID
4. Update `app/booking/page.tsx` line 35:

```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
```

### 3. Deploy to Vercel (Priority 3)

**Fastest deployment - 5 minutes:**

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

**Done!** Your site is live with HTTPS.

---

## 🎨 Key Differences from KBMS

This site has a completely different vibe:

**Celebrate Life:**
- Purple/gold colors (joyful, celebration)
- High energy animations
- Caribbean/African cultural focus
- Emotional, celebration-centered copy
- Event booking form
- Wedding-dedicated page
- Gallery showcasing joy

**vs. KBMS:**
- Blue/gold colors (professional, technical)
- Calmer animations
- Technical service focus
- Professional, authority-building copy
- Consultation form
- Portfolio showcasing installations
- No wedding-specific page

---

## 📚 Full Documentation

Need more details? Check these guides:

- **README.md** - Complete setup and features
- **CUSTOMIZATION.md** - How to modify colors, fonts, content
- **DEPLOYMENT.md** - Deploy to different platforms

---

## 🆘 Troubleshooting

**Issue: `npm install` fails**
- Make sure Node.js 18+ is installed
- Try: `rm -rf node_modules package-lock.json` then `npm install`

**Issue: Port 3000 already in use**
- Run on different port: `npm run dev -- -p 3001`

**Issue: Changes not showing**
- Save your files
- Refresh browser (Cmd/Ctrl + Shift + R)

---

## ✨ Pro Tips

**Development:**
- Website auto-refreshes when you save
- Check terminal for errors
- Use Chrome DevTools for mobile testing

**Content:**
- Use high-quality event photos
- Show DJOV in action
- Display happy clients dancing
- Caribbean/African cultural elements

**Testing:**
- Test booking form before launch
- Check all navigation links
- Verify mobile responsiveness
- Test on different browsers

---

## 📂 Quick File Reference

```
celebrate-life-events/
├── app/
│   ├── page.tsx           # HOME - Start here
│   ├── services/          # DJ, planning, equipment
│   ├── weddings/          # Wedding-specific page
│   ├── gallery/           # Event showcases
│   ├── about/             # DJOV story
│   └── booking/           # Event inquiry form
├── components/
│   ├── Navigation.tsx     # Header (update logo)
│   └── Footer.tsx         # Footer (update contact)
└── public/images/         # ← Put your photos here
```

---

## 🎯 Brand Voice Guide

When updating content, maintain this vibe:

**Do:**
- Use energetic, joyful language
- Emphasize celebration and joy
- Highlight Caribbean/African cultural expertise
- Show personality and warmth
- Use emojis sparingly but effectively

**Don't:**
- Be overly formal or corporate
- Focus only on technical specs
- Ignore the cultural fusion element
- Sound generic or bland

**Examples:**
- ✅ "Let's make your celebration unforgettable!"
- ❌ "We provide event services with professional standards"

- ✅ "30+ years of Caribbean fusion excellence"
- ❌ "Experienced in multiple music genres"

---

## 🔥 What's Next?

**Week 1:**
- [ ] Replace all images
- [ ] Update contact information
- [ ] Configure booking form
- [ ] Test on mobile devices
- [ ] Get feedback from friends

**Week 2:**
- [ ] Deploy to Vercel
- [ ] Add custom domain
- [ ] Set up Google Analytics
- [ ] Add real testimonials
- [ ] Create Instagram content

**Week 3:**
- [ ] Submit to search engines
- [ ] Share on social media
- [ ] Update business cards
- [ ] Start booking events!

---

## 🎉 You're Ready to Celebrate!

You now have a professional, vibrant website that:
- Showcases DJOV's expertise
- Attracts wedding and event clients
- Honors Caribbean/African cultural roots
- Converts visitors to bookings

**Questions?** Check the full README.md

**Managed by Kirk & Sidney Holdings**

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion
