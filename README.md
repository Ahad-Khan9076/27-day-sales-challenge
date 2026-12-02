# 27-Day Sales & Business Development Challenge

Premium landing page and enrollment platform for the 27-Day Sales & Business Development Challenge.

**Launch Date:** 21 December 2026  
**Enrollment:** Free (optional paid upgrade TBA)  
**Platform:** Google Meet + WhatsApp Community

**Live repo:** https://github.com/Ahad-Khan9076/27-day-sales-challenge

---

## Project Structure

```
sales-challenge/
├── index.html              # Main landing page
├── css/
│   └── style.css           # All styles
├── js/
│   └── script.js           # Frontend logic, countdown, form, interactions
├── assets/
│   └── images/             # Optional images / favicon
├── backend/
│   └── Code.gs             # Google Apps Script backend
└── README.md               # This file
```

---

## Quick Start (Local Preview)

1. Clone this repository.
2. Open `index.html` in a modern browser, or serve locally:

```bash
python3 -m http.server 8080
```

Visit `http://localhost:8080`.

> Form submissions run in **demo mode** until you connect Google Apps Script (see below).

---

## Features

- Responsive premium SaaS-style design
- Real countdown timer to 21 December 2026 (PKT / UTC+5)
- Interactive learning cards with expandable topics
- Three-phase roadmap
- Free vs optional paid upgrade section
- Fully validated enrollment form
- FAQ accordion
- Sticky navigation + mobile menu
- Scroll-reveal animations
- SEO meta tags + Open Graph
- WhatsApp community integration

---

## Google Sheets + Apps Script Integration

### Architecture

```
Browser Form → Google Apps Script Web App → Google Sheet
```

### Setup Steps

1. Create a Google Spreadsheet named e.g. `27-Day Challenge Enrollments`.
2. **Extensions → Apps Script** → paste contents of `backend/Code.gs` → Save.
3. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the Web App URL.
5. In `js/script.js`, replace:

```js
const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
```

with your Web App URL.

### Spreadsheet columns (auto-created)

Timestamp | Full Name | Email | WhatsApp | Profession | Experience | Enrollment Preference | LinkedIn | Fiverr | Upwork | Reason

---

## Brand Colors

| Token | Value |
|-------|-------|
| Primary Blue | `#527EFA` |
| White | `#FFFFFF` |
| Soft Blue | `#EDF3FF` |
| Light Background | `#F7F9FF` |
| Dark Navy | `#15254B` |
| Muted Text | `#64748B` |

Fonts: Inter + Outfit. Icons: Lucide.

---

## Deployment

Deploy the static files to Netlify, Vercel, GitHub Pages, or Cloudflare Pages.

Update Open Graph `og:url` in `index.html` to your live domain.

---

## WhatsApp Community

https://chat.whatsapp.com/EyEXEYIsLEo2PZP1SHBul4

---

© 2026 27-Day Sales & Business Development Challenge
