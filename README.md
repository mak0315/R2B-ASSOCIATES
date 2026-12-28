# R2B Associates website

Plain HTML, CSS and JavaScript. No build step, no database.

## Pages
- `index.html` — Home (hero, MGC featured showcase, MGC Jewel feature, portfolio preview, investment teaser)
- `about.html` — About R2B Associates (independence and process)
- `mgc.html` — MGC Developments developer profile
- `projects.html` — MGC project showcase with type filters
- `project-*.html` — 8 MGC project detail pages (Jewel, Divine, Liberty Terraces, Picasso, Holiday Inn & Suites, MGC-5, Fashion 1, El Casa)
- `investment.html` — advertised 1% monthly payment plan, project-specific notes, property inquiry form
- `properties.html` — R2B residential and commercial property overview
- `contact.html` — contact details and WhatsApp enquiry form
- `services.html`, `islamabad.html`, `rawalpindi.html`, `guide.html`, `calculators.html`, `404.html`

## Put it online (Vercel)
1. Set your address (needs Python): `python set-domain.py https://your-site.vercel.app`
   Or use your editor's "replace in all files" for `https://YOUR-DOMAIN.com`.
2. Upload this folder to a GitHub repository and import it at vercel.com (framework: Other).
   Netlify and normal cPanel hosting also work.

## After it is live
- Google Search Console and Bing Webmaster Tools: verify the site and submit `/sitemap.xml`.
- Create a Google Business Profile with the same name and phone number.
- Test one page at https://validator.schema.org
- Link the site from your Facebook, WhatsApp Business and property portal profiles.

## What is included for search and AI search
Unique titles and descriptions, canonical and social tags, structured data (RealEstateAgent, FAQ, breadcrumbs, project list),
`sitemap.xml`, `robots.txt` that allows search and AI crawlers, `llms.txt` and `llms-full.txt`.
No website can guarantee a ranking or a mention in AI answers. llms.txt is a proposed convention that not every AI service reads.
`robots.txt` also allows AI training crawlers (GPTBot, Google-Extended, CCBot and others); change it if you prefer not.

## MGC Developments content and images
- All MGC company facts, project descriptions, status labels, awards and payment-plan statements are taken from
  MGC Developments' published website (`https://mgcdevelopments.com/` and its project and about pages), reviewed December 2026.
- Project images in `assets/mgc/` are downloaded from MGC Developments' published website, compressed to WebP and credited in captions.
  Confirm you have permission to use them before publishing. Fashion 1 uses the visual MGC publishes for Fashion 1.
- R2B Associates is presented as an independent consultancy. The site does not claim an official partnership with,
  or authorised dealership of, MGC Developments. Keep this wording unless it is confirmed in writing.
- Do not add prices, inventory, completion dates or guaranteed returns. Confirm them with the developer first.
- Payment-plan percentages are MGC's advertised terms, not a quotation. Keep the project-specific disclaimers.

## Please confirm before publishing
- 0333-8130903 receives WhatsApp.
- You deal in all four property types and the areas listed on the city pages.
- MGC facts and images are still current.
- MGC's advertised payment plan terms for each project.

## To improve later
Add your office address, opening hours, real listings and genuine client reviews.
If you edit FAQ or card text, also update the structured data in that page, `assets/search-index.js` and `llms-full.txt`.
