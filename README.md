# Max Consulting Services website

## Run locally (VS Code terminal)
    cd max-consulting
    python -m http.server 8000 --bind 0.0.0.0

- This PC: http://localhost:8000
- Phone / other device on the same Wi-Fi: http://YOUR-PC-IP:8000
  (find the IP with `ipconfig` on Windows, look for IPv4 Address)

You can also just double-click index.html to open it.

## Structure
    index.html         All pages of the site (home, countries, courses, tools)
    css/style.css      Main styles
    css/mobile.css     Phone and small-screen fixes (loaded last)
    js/main.js         Menu, slider, popups, forms, WhatsApp and call buttons
    css/updates.css    Buttons, fields, navigation, ticket, calculator (loaded last)
    js/config.js       Lead email key and popup timing
    js/leads.js        Sends every form by email or WhatsApp
    js/ticket.js       Ticket popup and home page ticket
    js/loan.js         Education loan calculator
    js/ui.js           Menu, footer links, CGPA converter
    js/tools.js        Loan partners, shortlist finder
    js/pages.js        Page switching, country pages, courses, about, India
    data/data.js       Destination list, flag icons, loan partners
    images/            All photos and logos (72 files)

Load order in index.html matters: config.js, leads.js, data.js, main.js, tools.js, pages.js, loan.js, ticket.js, ui.js.
After changing a css or js file, raise the ?v= number in index.html so visitors get the new version.
Country guide text is inside js/pages.js (search "Study areas" or a country name).

## Receiving leads by email (Web3Forms)
1. Go to https://web3forms.com, enter the email that should receive enquiries, and copy the Access Key they email you.
2. Open js/config.js and replace PASTE_YOUR_ACCESS_KEY_HERE with that key.
Until the key is added, forms open WhatsApp with the details filled in, and the visitor presses Send.
3. Every form on the site (callback popup, Contact, Study in India, Book Free Counselling, Shortlist Finder, Loan) now emails you each enquiry.
4. The ticket popup (welcome, callback, counselling and loan buttons) has WhatsApp and email logos. WhatsApp opens a chat with 7799799139. Email goes straight to you when the key is set; otherwise it opens a ready message to Info@maxconsultingservices.in.
Leads can also be viewed in your Web3Forms dashboard. Free plan limits apply.

## Ticket popup
Opens 15 seconds after arrival. If closed without details it returns after 2 minutes.
It waits while someone is typing, and stops for 30 days once details are sent. Change the times in js/config.js.

## Phone numbers and hours
Main and WhatsApp: 7799799139. Alternate calls: 7799799138. Office hours: 10 am to 6 pm.

## Loan currency
Daily exchange rates come from open.er-api.com (free, no key; keep the credit link on the page). If it cannot load, saved rates in js/loan.js are used.
