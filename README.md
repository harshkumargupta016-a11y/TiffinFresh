# TiffinFresh — *Ghar Jaisa Khana, Roz.*

A responsive, SEO-optimized website for a local Indian tiffin and homemade meal subscription service, built with **HTML5**, **CSS3**, and **Vanilla JavaScript**.

- **Live Website:** https://tiffinfresh-gold.vercel.app/
- **Admin Panel:** https://tiffinfresh-gold.vercel.app/admin.html

---

## Tech Stack

- **Frontend:** Semantic HTML5, CSS3 (Custom Properties, Flexbox, Grid, Mobile-First Responsive Design), Vanilla JavaScript (ES6+)
- **Typography:** Plus Jakarta Sans & Inter (Google Fonts)
- **Hosting & Version Control:** GitHub & Vercel (Static Deployment)

---

## Key Features

- **Home & Brand Storytelling:** Hero section with custom Indian thali photography, *Why Choose Us*, *How It Works*, *Customer Testimonials* carousel, and *FAQ* accordion.
- **Interactive Food Menu:** Search by dish name/description, filter by category (`Thali`, `Combos`, `Protein Bowls`) and diet (`Veg`, `Non-Veg`), and add items to the inline **Your Tiffin Order** section.
- **Subscription Plans & Enquiry Modal:** Toggle **Veg / Non-Veg** and **Lunch / Dinner / Lunch & Dinner** across Daily, Weekly, and Monthly plans. Submitting the enquiry form generates a pre-filled WhatsApp message with all selected details.
- **WhatsApp Integration:** Floating WhatsApp button, per-dish WhatsApp enquiry buttons, inline cart WhatsApp checkout, and subscription WhatsApp enquiries.
- **Validated Contact Form:** Validates Full Name, 10-digit Phone Number, Email, Subject, and Message. Supports optional **Web3Forms** API delivery or instant WhatsApp / Email app fallback.
- **Admin Panel (`admin.html`):** Login-protected dashboard (`admin` / `tiffin@123`) to add/edit/delete menu dishes (with photo upload & compression), update subscription pricing, edit website/contact details, and export an updated `data.js` file.
- **SEO & Performance:** Unique meta tags, Open Graph & Twitter cards, canonical URL, `LocalBusiness` JSON-LD structured data, `robots.txt`, `sitemap.xml`, SVG favicon, compressed JPEG images, and lazy loading.

---

## Project Structure

```text
TiffinFresh/
├── index.html          # Main landing page & sections
├── admin.html          # Admin login & management dashboard
├── style.css           # Design system, layout & mobile-first responsive styles
├── data.js             # Editable menu items, plans, & business contact config
├── script.js           # Menu filtering, cart, modal, form validation & animations
├── admin.js            # Admin auth, dish CRUD, photo compression & data.js export
├── favicon.svg         # Brand SVG favicon
├── robots.txt          # Search engine crawling directives
├── sitemap.xml         # XML sitemap
└── assets/
    └── images/         # Optimized food & tiffin photography
```

---

## Local Development

Since this is a pure static HTML/CSS/JS project, no build step or dependencies are required. Serve the root folder with any static HTTP server (for example, VS Code Live Server, `npx serve`, or Python `http.server`) and open `http://localhost:5500`.

### Customizing Content
1. Edit [data.js](data.js) directly to update `whatsappNumber`, `businessEmail`, `businessAddress`, `menuItems`, `subscriptionPlans`, or `web3formsAccessKey`.
2. Or open `admin.html` (`admin` / `tiffin@123`) to edit items visually, preview in your browser, and click **Download data.js** to save changes back to the repository.
