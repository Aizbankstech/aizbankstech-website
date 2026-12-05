# Aizbankstech website — HOW IT WAS DONE

## What we are building
We are converting the entire Shopify store into a standalone website at
**aizbankstech.ca** — everything that is in the shop, plus more. A real,
full website: Home, Shop with all the products, Best Buy page, Amazon
page, Services, About (company + founder), team photos, and a quote
calculator.

## Why we are not copying Shopify's code
There is no app that can copy a Shopify store into plain files that work
anywhere else. Shopify's theme code (Liquid) only runs on Shopify. So
instead we rebuild everything from the store's content — all the products,
prices, pages, services and pictures — which I already have from the shop
work. Same store, rebuilt as plain HTML, CSS and JavaScript.

## Where the site lives while we build
The site is built here as a page you can open and check. We build it step
by step together: you look at each part and tell me what to change, until
it is perfect. When it is perfect, we export the finished file and host it
on GitHub Pages, then point aizbankstech.ca at it.

## Do we need Python?
No — not for this website, and not for the calculator. JavaScript does the
maths right on the page, instantly, with no server. Python (a backend) only
earns its place later, if the site ever needs to **save** things on a
server — for example a saved-enquiries database, logins, or a booking
system. The shop's payments stay with Shopify/PayPal, not with this site.

## Team photos
Send the team photos and they go in `images/` and onto the About page.

## Design rule — clean front page
Like professional websites, the home page hero stays clean: only the
company name, tagline and picture, with buttons to explore. No delivery
prices, no services list, no contact email at the front. The contact email
lives in the About section and in the footer as footnotes. No delivery
prices ($25/$50) anywhere on the page yet — no products are listed yet.
When products are listed, do NOT write '$25 home delivery' — add the $25
into the delivery cost itself. The Services section sits below the shop, not
at the front.

## About-section photo (free, no fine)
The About section uses a free stock photo: four multi-ethnic adults
collaborating around a laptop — teamwork with technology, reflecting
Canada's multicultural diversity. It is Pexels photo 5256526, free under
the Pexels License (commercial use, no attribution needed), saved as
`images/multicultural-team.jpg` (750×500 JPEG). It is a licensed stock
photo, not a photo of a real named person, so there is no copyright or
privacy fine.

## Clean code — like your CSTP classes
The code stays plain and clean, the way CSTP 1106 teaches it, so you can
read and relate to every line: plain HTML, CSS and JavaScript only, no
frameworks. Semantic tags (header, nav, main, section, footer), one
external stylesheet, one external script linked in the head with `defer`,
simple functions (`getElementById`, `addEventListener`), short plain-word
comments. No minified code, no clever shortcuts.

## Steps
1. HTML + CSS — first version done (Home, About, services, shop sections).
2. Full conversion — running now (whole Shopify store, elaborately).
3. JavaScript — responsive menu, filters, quote calculator.
4. Team photos — when you send them.
5. Host on aizbankstech.ca when it is perfect.

## What's in this zip (for VS Code)
- `index.html` — the page. Open it in VS Code and run it.
- `style.css` — all the design (CSS).
- `script.js` — all the behaviour (JavaScript).
- `images/` — all 52 pictures: the hero, the team photo, and one real picture for each of the 50 products that has a picture in the Shopify store. The other 10 products have no picture in the store, so they show an icon on the page, just like in the store.
- `HOW-IT-WAS-DONE.md` — this file.

This zip mirrors the Shopify store: all 60 products, in the same 8 sections as the shop home page, with the same names and prices.
Security Systems is organized by company: open the parent folder (Security Systems — CCTV cameras and NVRs) to see the companies (Hikvision, Avigilon, Dahua, Blink, Ring, Uniview), click a company to see its products in their sections. Dahua and Uniview have no products yet, so they say coming soon.
When you make an edit in VS Code, tell me what you changed and I will make the same change on the site.

## About page update — 5 Dec 2026
- The About section now matches the Shopify About page: "Our Story" (Surrey, BC, run by Aifuwa Isaac; serving BC - Vancouver - Surrey - Burnaby and all of Canada), the video in the middle, "Aizbankstech Security Systems", and "More Videos Coming Soon".
- The video is NOT uploaded here: the middle of the About page shows a thumbnail picture (images/video-thumbnail.jpg, with a play button drawn on it). The whole picture links to the Facebook Reel https://facebook.com/reel/3745684848929334/ (opens in a new tab). Tap it to watch the full video on Facebook.
- To add a new video later: make a thumbnail the same way, put it in images/, and copy the video block in the About section, changing the picture and the Facebook link.

## Wiki page — 5 Dec 2026
- New "Wiki" section on the site (menu: Wiki, after About): short plain answers about our products and services — choosing a CCTV system, why a Wi-Fi adapter does not work with an NVR, Hikvision in Canada, Avigilon Unity vs Alta, home delivery across BC, and watching our videos.
- To add a new wiki article: copy one why-card block inside the Wiki section and change the heading and the text.
