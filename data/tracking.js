/* ==========================================================================
   TRACKING IDs: the only place any tracking ID is typed.
   Read by assets/js/tracking.js (loads the tags, counts conversions) and
   assets/js/legal.js (the Privacy page's cookies section matches these).

   An ID that is "" or still contains XXXX is skipped silently, so the site
   works normally before the real IDs are added.

   Where to find them:
     googleAdsId   Google Ads → Goals → Conversions → (any action) → Tag setup
                   → "Install the tag yourself": the AW-… value in gtag('config', …)
     conversions   same place, the "Event snippet" of each conversion action:
                   the full send_to value, "AW-…/…"
     ga4Id         analytics.google.com → Admin → Data streams → Web → Measurement ID
     metaPixelId   business.facebook.com → Events Manager → Data sources → Pixel ID

   Tags load only on the live site (best1malaysia.com), never on local
   previews, unless debug is true. debug also logs every event with
   console.debug. Never publish with debug: true.
   ========================================================================== */
export const tracking = {
  enabled: true,                          // set false to switch all tracking off
  debug: false,                           // true = also load on local previews + log events to the console
  googleAdsId: "AW-XXXXXXXXXX",           // from Google Ads → Goals → Conversions → Google tag
  ga4Id: "G-XXXXXXXXXX",                  // optional; leave "" if not using GA4 yet
  metaPixelId: "",                        // optional; e.g. "123456789012345"
  conversions: {
    formSubmit:    "AW-XXXXXXXXXX/XXXXXXXXXXXXXXXXXXXX",   // consultation form sent (counted on thank-you.html)
    whatsappClick: "AW-XXXXXXXXXX/XXXXXXXXXXXXXXXXXXXX",   // any WhatsApp link clicked
    phoneClick:    "AW-XXXXXXXXXX/XXXXXXXXXXXXXXXXXXXX",   // any tel: link clicked
  },
};
