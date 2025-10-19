# Leaf & Loft - Houseplants Shop

A polished single-page storefront that satisfies the assignment rubric while adding category filters, a richer cart summary, and a cohesive visual system. Everything runs client-side and persists state with `localStorage`.

## Quick Start
- Open `index.html` directly in your browser, or
- Serve locally (recommended for hash routing): `python -m http.server` and visit `http://localhost:8000/index.html`

## Project Structure
- `index.html` - Shell with header, router mount point, and footer
- `styles.css` - Visual design, layout, and responsive rules
- `app.js` - Product data, cart state, views, and hash router
- `assets/` - Optional SVG placeholders used as offline fallbacks for product photos

## Rubric Checklist

**GitHub (6 pts)**
- Commit only these three files to a public repository.

**Landing Page (5 pts)**
- Hero section with atmospheric background image.
- Company intro paragraph plus CTAs for shopping and viewing the cart.
- Added stats, feature cards, greenhouse image gallery, and testimonial for a more polished look.

**Product Listing (9 pts)**
- Six distinct houseplants with true-photo thumbnails (sourced from Wikimedia Commons), price, and category pill.
- Filter bar toggles Low Light, Air Purifying, and Pet Friendly groupings.
- Add to Cart updates the header badge, disables the button, and stores the item.
- Dedicated banner with imagery spotlights current bundles.
- Each photo falls back to a matching SVG in `assets/` if the network is offline.

**Header (7 pts)**
- Persistent navigation for Home, Products, and Cart.
- Cart icon badge reflects the live quantity on every page.
- Active route styling driven by the hash router.

**Shopping Cart (23 pts)**
- Table displays each plant with thumbnail, unit price, quantity controls, and subtotal.
- Increment and decrement buttons adjust counts; removing down to zero deletes the line.
- Dedicated remove button per product.
- Summary panel shows subtotal, shipping (free over $75), and final total.
- Checkout button triggers a "coming soon" alert; Clear Cart and Continue Shopping actions included.
- Cart page now opens with a shipping-prep photo banner (and an inspiration banner when empty).

## Deploy to GitHub Pages
1. Create a public repository and push these files (`git add .`, `git commit -m "init"`, `git push`).
2. In GitHub: Settings -> Pages -> Build and deployment -> Source = Deploy from a branch; Branch = `main`, folder = `/`.
3. Copy the published Pages URL (for example `https://<user>.github.io/<repo>/`) for your submission.

## Notes
- Product photos load from Wikimedia Commons (see `app.js` URLs); automatic fallback swaps in the local SVG if a photo fails or you go offline.
- Clear the `localStorage` key `leafloft_cart_v1` to reset the experience.
