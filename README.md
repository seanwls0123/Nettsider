# Nettsider

SWD Norway sine nettsider. Hver mappe er et eget Vercel-prosjekt:

- `swdnorway/` – SWD Norway (statisk side)
- `blikkfang/` – Blikkfang / EyeCatch Studios, med bestillingsskjema og admin (`/admin`)

Blikkfang trenger disse miljøvariablene i Vercel: `ADMIN_PASSWORD`, og valgfritt
`RESEND_API_KEY`, `NOTIFY_EMAIL` og `NOTIFY_FROM`. Bestillinger og bilder lagres privat i Vercel Blob.
