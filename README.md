# Kusum Devi Marriage Garden & Shri Shubh Catering Services

A classy, mobile-friendly website to showcase the marriage garden and catering
business — garden, decoration, lighting and food — all in one place.

Built with **Next.js (JavaScript)**. No database or server needed — enquiries
go straight to WhatsApp.

## Pages

- **Home** — grand hero, intro, occasions, services, décor preview, testimonials
- **About Us** — the family story and values
- **Services** — the complete package (garden, décor, lighting, catering, seating, hosting)
- **Decorations** — décor themes and what we decorate
- **Menu & Pricing** — catering packages with per-plate prices + full menu
- **Gallery** — photo grid of events
- **Contact** — phone, WhatsApp, map and an enquiry form

## Running it

```bash
npm install      # first time only
npm run dev      # start the site at http://localhost:3100
```

For the live/production version:

```bash
npm run build
npm start         # serves at http://localhost:3100
```

## ✏️ How to edit your details (easy!)

Almost everything you'll want to change lives in **one file**:

```
app/_data/site.js
```

Open it and edit:

| What                         | Where in the file      |
| ---------------------------- | ---------------------- |
| Phone numbers, email, address| `site` section (top)   |
| WhatsApp number              | `whatsapp` (digits only, e.g. `919812345678`) |
| Menu packages & prices       | `menuPackages`         |
| Full food menu items         | `menuSections`         |
| Services                     | `services`             |
| Decoration themes            | `decorThemes`          |
| Testimonials                 | `testimonials`         |
| Photos                       | `images`               |

### Using your own photos (recommended)

The site currently uses elegant sample photos from the internet. To show your
**real** garden, décor and food photos:

1. Put your photos in the `public/images/` folder (create it if needed).
2. In `app/_data/site.js`, change a photo URL to your file, e.g.:
   ```js
   heroA: "/images/my-wedding-setup.jpg",
   ```

Your real photos are the biggest selling point — swapping them in makes the
site truly yours.

## Colours & style

The premium maroon-and-gold theme lives in `app/globals.css` (see the
`:root` variables at the top if you ever want to tweak colours).
