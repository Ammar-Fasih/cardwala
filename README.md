# Ammar Fasih Hanif & Adina Jujara — Wedding Invitations (3 Independent Editions)

This repository contains **three completely independent, standalone wedding invitation web apps** plus a clean selector hub at the root URL:

| Edition | URL Path | Style & Interactive Opening |
| --- | --- | --- |
| **Selector Hub** | `/` | Overview gallery with direct links and copy-link buttons for all 3 cards |
| **Sage & Cream** | `/sage/` | Botanical olive-branch stationery, parting cream curtains, heart scratch-off date reveal, dark espresso countdown card, 3:4 portrait gallery |
| **Royal Velvet Curtain** | `/curtain/` | Deep burgundy/navy palace theme, swipe-apart pleated velvet stage curtains, falling rose petals, pull-the-tassel date reveal |
| **Royal 3D Hardcover Book** | `/book/` | Gold-foil velvet hardcover book with 3D cover-hinge turn, gilded pages, falling rose petals, pull-the-tassel date reveal |

## Hosting All 3 Editions on GitHub Pages
A ready-to-use GitHub Actions workflow is included at `.github/workflows/pages.yml`.

1. Push this project to your GitHub repository (`https://github.com/Ammar-Fasih/cardwala`).
2. Make sure the repository visibility is set to **Public** (GitHub Pages requires Public on free GitHub plans): **Settings → General → Danger Zone → Change visibility**.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Once the workflow completes, all pages are live at:
   - `https://ammar-fasih.github.io/cardwala/`
   - `https://ammar-fasih.github.io/cardwala/sage/`
   - `https://ammar-fasih.github.io/cardwala/curtain/`
   - `https://ammar-fasih.github.io/cardwala/book/`

## Customizing Details
- **Sage & Cream edition:** Edit the top `CONFIG` object in `src/App.tsx`.
- **Royal Curtain & 3D Book editions:** Edit the top `ROYAL_CONFIG` object in `src/editions/royal/config.ts`.
