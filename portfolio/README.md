# CA Minal Sharma · Gen AI Finance Portfolio

**Live site**: [Deploy to Netlify](#deploy-to-netlify)

A professional portfolio & course landing page for **CA Minal Sharma**, Chartered Accountant, AI Trainer & Ex-PwC — showcasing the *Claude for Finance · UAE Edition* Gen AI workshops, powered by **NEXA Accounting & Tax Consultancy FZC**, Dubai.

---

## 📁 File Structure

```
portfolio/
├── index.html          ← Main page (all sections)
├── style.css           ← All styles & light theme
├── script.js           ← Animations, parallax, WhatsApp widget
├── NEXA_logo.png       ← NEXA logo (transparent background)
├── minal sharma img.jpg← Trainer photo
├── netlify.toml        ← Netlify config (headers, redirects, cache)
└── README.md           ← This file
```

---

## 🚀 Deploy to Netlify

### Method 1 — Drag & Drop (Fastest)
1. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Drag the entire **`portfolio/`** folder into the deploy zone
3. Done — your site is live in seconds!

### Method 2 — GitHub (Best for updates)
1. Push the `portfolio/` folder to a GitHub repo
2. Log in to [app.netlify.com](https://app.netlify.com)
3. Click **Add new site → Import an existing project**
4. Connect GitHub, select your repo
5. Build settings: **no build command needed**, publish directory = `.`
6. Click **Deploy**

---

## ⚙️ After Deployment — Update URLs

Once you have your live URL (e.g. `https://minal-sharma.netlify.app`), update these two lines in `index.html`:

```html
<link rel="canonical" href="https://YOUR-SITE.netlify.app/" />
<meta property="og:url" content="https://YOUR-SITE.netlify.app/" />
<meta property="og:image" content="https://YOUR-SITE.netlify.app/NEXA_logo.png" />
<meta name="twitter:image" content="https://YOUR-SITE.netlify.app/NEXA_logo.png" />
```

---

## 📞 Contact / Powered By

- **NEXA Accounting & Tax Consultancy FZC** — [nexataxconsultancy.ae](https://nexataxconsultancy.ae)
- WhatsApp: +971 55 258 3692
- Email: info@nexataxconsultancy.ae
- LinkedIn: [ca-minal-sharma](https://linkedin.com/in/ca-minal-sharma)
