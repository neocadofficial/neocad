# NeoCAD · Static website

Open index.html after extracting the ZIP. The HTML, fonts, scripts and images work locally. Upload the site contents to the root of a static host, keeping assets/ and blog/ together. Back up your existing site first. No build step or server-side package is required.

## Editing the storefront

- The 12 HTML pages share assets/css/style.css and assets/js/main.js. When adding a page, add it to the search list in main.js. Keep navigation and footer links consistent across pages.
- Products use assets/js/product-pages.js. Keep option prices, product descriptions, shipping, marketplace links and catalog cards in sync. The car picker on shop.html reads data-fit on each card, so set it when adding a product or changing fitment. Orders create drafts in the visitor's email application. Every email button also opens a box from main.js with the address, a Gmail link and copy buttons, for visitors with no email application. Buttons marked data-request-form also show the Google Form link for custom parts. Its address is in main.js. There is no automatic submission, payment processing or inventory tracking.
- pricing.html and assets/js/neocad-estimator.js contain the published rates and estimator. If rates change, update both. The email link uses the current selections. The estimate excludes any applicable tax and dryer time.
- The homepage drawing is a stylized illustration based on the supplied Fusion view. It is not a dimensioned manufacturing drawing. Actual product photographs are under Printed and Installed.
- The Inter and Inter Tight fonts are served locally. Their licenses are in assets/fonts/. No FigCraft, RTK, Codex or Figma dependency is shipped with the website.

## Before going live

Review fitment, prices, available materials, direct-order address, and external listings. Confirm that email drafts open in the intended mail client. Keep any host-specific files, DNS settings and domain configuration from your existing deployment.

## Logo

Keep the original N in assets/img/logo-nav-dark.png unchanged across all pages. CSS frames the N next to the wordmark. Do not redraw, recolor or replace it.

## After changing styles or scripts

Change the ?v= date on the style.css, main.js and neocad-estimator.js links in every page. Browsers then load the new file instead of a saved copy.
