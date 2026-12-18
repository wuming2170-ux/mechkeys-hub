# MechKeys Hub - Mechanical Keyboard Guides

An independent website focused on mechanical keyboards, built with pure HTML/CSS/JS.

## Site Structure

```
mechkeys-hub/
├── index.html          # Homepage - Best keyboards 2025
├── 60_percent.html     # 60% compact keyboards
├── 65_percent.html     # 65% compact keyboards
├── tkl.html            # Tenkeyless keyboards
├── full-size.html      # Full-size with numpad
├── best-value.html     # Budget picks under $100
├── switches.html       # Switch type guide
├── data/
│   └── products.js     # Legacy product data
└── assets/            # CSS/JS if needed
```

## Next Steps

### 1. Shopping links
Use plain product links without tracking parameters. Keep blocked, missing and paused purchase destinations unavailable.

### 2. Catalog checks
Run `node scripts/sync-search-index.mjs --check`. Keep affiliate statements and unlicensed external images out of the site.

### 3. Deploy
- Push to GitHub and connect to Vercel/Netlify
- Or host on any static hosting

### 4. SEO Setup
- Register Google Search Console
- Submit sitemap
- Set up Google Analytics
- Consider Bing Webmaster Tools

### 5. Content Expansion
- Add individual product review pages
- Create comparison tools
- Add "Best Keyboards for Gaming" / "Best Keyboards for Typing" landing pages
- Build internal linking structure

## Tech Stack
- Pure HTML5 + Tailwind CSS
- Vanilla JavaScript
- Static hosting (Vercel/Netlify)
- No backend required

## Getting Started
Simply open `index.html` in a browser to preview.


