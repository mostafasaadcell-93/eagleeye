# Eagle Eye Real Estate — demo website

A pitch demo for Eagle Eye Real Estate (Instagram: eagle_eyerealestate). Static HTML, CSS and JavaScript, no build step.
Open `index.html` or deploy the folder as it is (Vercel: framework "Other", no build command).

## What is in it

- Home: looping hero, search by market / type / budget, the three markets (Georgia, Dubai, Lebanon),
  featured opportunities, the six services from their Instagram highlight, an investment calculator
  and a "list your property" form.
- Opportunities: filters by market, type and budget, sorting, and a saved shortlist (hearts).
- A page per listing: photo gallery with lightbox, facts, features, consultation and WhatsApp buttons.
- About us and Contact us.
- Every form opens WhatsApp on +961 79 414 714 with the message already written.
- Arabic and English, switched from the header.
- Opening intro (once per visit) and a looping gold animation in the header.

## Files

- `assets/js/data.js` — photos, markets, listings and contact details. This is the file to edit.
- `assets/js/i18n.js` — the Arabic text.
- `assets/js/site.js` — the engine (routing, cards, filters, forms, calculator, lightbox).
- `assets/css/site.css` — the design.

## To replace before going live

1. **Listings.** All six listings are samples (`sample: true`) with invented titles, sizes and prices.
   Replace them with Eagle Eye's real projects and remove `sample: true`.
2. **Photos.** Every photo is a stock placeholder. Swap in their own project photos in `assets/media/`
   and register them in `EE_MEDIA`.
3. **Logo.** The header uses a text wordmark. Put their eagle logo file in when they send it.
4. **About text and the "How we work" steps** were written for the demo from their bio and services post.
5. **Calculator.** It only multiplies the visitor's budget by the yield they choose. Set the default yield
   (`calc.rate` in `site.js`) to a figure they are comfortable showing.
6. The services, slogans and the phone number come from their Instagram profile and highlights.
