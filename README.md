# porashuna-lab
# PORASHONA LAB

**Student Productivity & Essentials**
Study Smarter. Make Progress.

A static product website built with HTML, CSS and vanilla JavaScript. Orders are placed through WhatsApp. The website does not take payments.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure: hero, shop, About, FAQ, footer |
| `styles.css` | Colours, layout and mobile design |
| `products.js` | WhatsApp number, categories and products |
| `app.js` | Product cards, filters, details and order links |

## Setup

In `products.js`, replace `YOUR_WHATSAPP_NUMBER` with your number: country code first, digits only (for Bangladesh, `880` followed by the number without its leading 0).

Order buttons stay disabled until a valid number is set.

## Test locally

Open `index.html` in a browser. Fonts need an internet connection.

## Publish on GitHub Pages

1. Upload the files to the root of a repository.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, then `main` and `/ (root)`.
4. Save, and wait for the site link to appear.

## Add a product

Add a block to `PRODUCTS` in `products.js`, separated from the previous one by a comma:

```js
{
  id: "your-product-id",      // unique, lowercase, hyphens
  name: "Product name",
  category: "FOCUS",          // PLAN, FOCUS, ACHIEVE or LIFE
  price: 0,                   // number only
  summary: "Short description.",
  includes: ["First item"],
  cover: "",                  // "images/cover.jpg"
  previews: []                // ["images/page-1.jpg"]
}
```

## Images

Put images in an `images` folder next to `index.html`. File names are case-sensitive on GitHub Pages, so `Cover.jpg` and `cover.jpg` are different files.

## Note

Anything in this website's files can be seen by visitors. Do not put your paid PDF or dashboard files in the repository.
