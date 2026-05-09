# Saloni-Saloon

> Cold-pitch product engagement for **Saloni Studio Unisex Salon** — Shop 9 & 10, DDA Market Block H, Saket, New Delhi.
> A bespoke website + WhatsApp automation bundle for one of Saket's top-rated salons (4.9★ from 1,106 Google reviews).

---

## Repo layout

```
.
├── PRODUCT_SPEC.md      ← Full engagement spec — start here
├── README.md            ← You are here
├── media/               ← Source assets we mined for the build
│   ├── google_maps/     ← 12 high-res photos from Google Business Profile
│   ├── listings/        ← 21 photos from MakeoverZ (spot-check needed)
│   └── *.png/jpg        ← Original briefing screenshots
└── web/                 ← The actual website (Next.js 16 app)
    ├── src/app/         ← 5 pages: home, services, bridal, about, visit
    ├── src/components/  ← layout, sections, animations, ui, providers, seo
    ├── src/lib/         ← salon data, services catalogue, WhatsApp helpers
    └── public/media/    ← Real Saloni photos optimised for serving
```

## The deal at a glance

| | |
|---|---|
| Salon Google rating | 4.9★ / 1,106 reviews |
| Estimated monthly revenue | ₹10–15 lakh |
| Their digital footprint | None (no website, no booking, no CRM) |
| Target deal | ₹35,000 setup + ₹5,000/mo retainer |
| Projected ROI for them | 5–10x in month 1 |
| Tech stack | Next.js 16 + Vercel + Supabase + AiSensy WhatsApp BSP |
| Phase 1 (website + wa.me deep-links) | ~5 days |
| Phase 2 (full Meta API automation) | ~28 days |

## Run the website locally

```bash
cd web
bun install        # one-time
bun run dev        # http://localhost:3000
```

Stack: Next.js 16.2 · React 19.2 · Tailwind v4 · Motion 12 · Lenis · GSAP · TypeScript 5

## Production build

```bash
cd web
bun run build
bun run start
```

## Where to deploy

`web/` is Vercel-ready. `vercel link && vercel deploy` from inside `web/` and you're live.

## Next steps for the cold pitch

1. Approve `PRODUCT_SPEC.md`
2. Deploy `web/` to a Vercel preview at `saloni-preview.vercel.app`
3. Print a 1-page PDF of the proposal + record a 2-min Loom of the dashboard mock
4. Walk into Shop 9 & 10, DDA Market Block H — show the live preview on your phone — close the deal
