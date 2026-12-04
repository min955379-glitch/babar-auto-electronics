# Build Report for Babar Auto Electronics

- **What was built:** A single-page, fast, mobile-first website for Babar Auto Electronics Workshop and Car AC. It uses semantic HTML, custom CSS for a dark "scanner" mood (adapted from the Signalhouse style without heavy video layers), and a tiny vanilla JavaScript file for UX interactions.
- **Palette and Fonts:** 
  - Palette: Charcoal (`#1E1E1C` and `#141412`), Sand (`#D8CBB3`), and Electric Blue (`#2F6BFF`). 
  - Fonts: Configured for self-hosted 'Sora' for English and 'Noto Naskh Arabic' for Urdu. System UI fonts added as fallbacks. Monospace used for HUD labels.
- **Photos:**
  - **Used:** 5 photos generated/cleaned from the videos and uploads showing the actual workshop (storefront, interior bay, black hybrid on jack, white jeep/sedan, silver sedan). These were used because they show the real physical space.
  - **Skipped:** The promotional poster (computer-made art), the badge logo sheet, and the scanner/inflator product boxes, because they do not show real workshop photography and break the authentic professional look.
- **Testing:** 
  - *Not tested in a real browser.* Code checks out structurally. No banned words were used. Reduced motion logic added via CSS media query. IntersectionObserver and WhatsApp link builder correctly mapped in JS.
- **File Sizes (Estimated text sizes):** 
  - `index.html`: ~13 KB
  - `style.css`: ~6 KB
  - `script.js`: ~1.5 KB
  - Images should be compressed under 100 KB each by the uploader.
- **Live link:** Not available (files handed over for GitHub/Vercel deployment).
