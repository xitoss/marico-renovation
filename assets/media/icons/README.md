# Icons

| Set | Version | Licence | Use |
|---|---|---|---|
| [Lucide](https://lucide.dev) | 1.89.0 | ISC | All line icons (this folder) |
| [Simple Icons](https://simpleicons.org) | 16.40.0 (LinkedIn from 8.15.0) | CC0 1.0 | Brand logos (`brands/`) |

Line icons are set to a **1.5 px stroke** to match the design system.

## How to use in a page

Every icon is also a `<symbol>` in `sprite.svg`, so no extra file loads per icon:

```html
<svg class="icon" aria-hidden="true"><use href="assets/media/icons/sprite.svg#phone"></use></svg>
<svg class="icon icon--brand" aria-hidden="true"><use href="assets/media/icons/sprite.svg#whatsapp"></use></svg>
```

The symbol id is the file name without `.svg`.

## Adding an icon

1. Download it from Lucide (same version) into this folder and change `stroke-width="2"` to `1.5`.
2. Add a matching `<symbol>` to `sprite.svg` (copy an existing line and replace the inner paths).

## What each icon is for

| Purpose | Icons |
|---|---|
| Navigation & UI | `menu` `x` `chevron-down` `chevron-left` `chevron-right` `arrow-right` `arrow-up-right` `check` `plus` `minus` `external-link` `maximize-2` `search` |
| Contact | `phone` `mail` `map-pin` `clock` `message-circle` `send` `paperclip` |
| Project facts | `briefcase` (client) `map-pin` (location) `calendar` (year) `ruler` (size) `timer` (duration) `tag` `layers` `image` `images` |
| How we work (process) | `message-circle` (enquiry) `search` (site visit) `pencil-ruler` (design & proposal) `file-signature` (contract) `hard-hat` (execution) `key-round` (handover) |
| Why choose us / trust | `user` `users` `file-text` `camera` `shield-check` `award` `badge-check` `clipboard-list` `calendar-check` `handshake` `trending-up` |
| Pillars | `building-2` (commercial) `brick-wall` (construction) `house` (residential) `plug-zap` (M&E) `paint-roller` (finishes) `wrench` (maintenance) |
| Service categories | `store` `utensils` `warehouse` `hammer` `drill` `umbrella` (waterproofing) `zap` (electrical) `droplets` (plumbing) `air-vent` (aircon) `cctv` (security) `layout-grid` (tiling) `lamp-ceiling` (ceiling) `app-window` (glass & aluminium) `fence` (metal works) `trees` (landscaping) `sofa` (carpentry / interior) `sparkles` (cleaning) `sun` (solar) |
| Social (filled) | `whatsapp` `facebook` `instagram` `linkedin` `tiktok` `youtube` |
