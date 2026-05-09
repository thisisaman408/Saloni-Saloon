# Product Spec — Saloni Studio Cold-Pitch Engagement

**Client**: Saloni Studio Unisex Salon, Shop 9 & 10, DDA Market, Block H, Saket, New Delhi 110017
**Owner contact**: 098107 32466 (primary), 8287318835 (reception)
**Date**: 2026-05-08
**Engagement type**: Cold pitch → bespoke website + WhatsApp automation, single-client deal
**Target close**: ₹35,000 setup + ₹5,000/mo retainer (24-month LTV ≈ ₹1.55 lakh)

---

## 1. Executive summary

Saloni Studio is a **top-1% Saket salon by reputation** (4.9★ / 1,106 Google reviews) doing an estimated **₹10–15 lakh / month revenue** with **zero digital infrastructure** beyond a phone number and an Instagram account. They are leaking an estimated **₹3–5 lakh / month** to no-shows, aggregator commissions, and dead repeat-customer pipelines.

We pitch a single bundled product:
1. A **branded conversion website** at `salonistudiosaket.com`
2. A **WhatsApp-first booking + reminder + retention automation** built on AiSensy + Supabase + Vercel
3. A **simple owner dashboard** to run the whole thing without us

We charge **₹35,000 one-time + ₹5,000/month**. ROI for them = **5–10x in month 1**. Margin to us ≈ **₹3,700/mo recurring + ₹25,000 build margin** on roughly 5–8 days of work.

---

## 2. The client (who they are, what they earn)

### Reputation & footprint
| Signal | Value |
|---|---|
| Google rating | **4.9 ★ — 1,106 reviews** (top quartile in Saket) |
| Shop | Two combined units (9 & 10), DDA Market Block H — premium South Delhi |
| Owner | Women-owned, replies personally to Google reviews |
| Brand partner | L'Oréal Professional (visible products in storefront) |
| Hours | 10am–8pm, 7 days |
| Estimated chairs | 6–8 (hair + nail + facial stations) |
| Instagram | @salonistudiosaket — 6,080 followers, active but not converting |
| Listing platforms | Google, MagicPin, MakeoverZ, WeddingWire, Up To 75, Feelaxo, BewTee |

### Service catalogue + real (non-promo) prices
- **Hair (Men)** — Cut + wash + shave: ₹500 | Hair color: ₹2,500+
- **Hair (Women)** — Cut + wash + blowdry: ₹800 | Spa + cut: ₹1,500 | Global color: ₹4,000 | Smoothening: ₹7,000 | Keratin: ₹8,000 | Rebonding: ₹5,000
- **Skin** — Gold/Diamond facial + waxing + mani-pedi combo: ₹2,500
- **Nails** — Manicure + pedicure: ₹1,000 | Rica wax full arms+legs: ₹1,500
- **Makeup** — Party makeup + hair styling: ₹4,000 | Bridal makeup: estimated ₹15,000–₹50,000
- **Waxing** — Full arms + full legs: ₹700 (standard) / ₹1,500 (Rica)

### Revenue model — back-of-envelope

```
Conservative:   30 customers/day × ₹900 ATV  × 28 days =  ₹7.5 L/mo
Moderate:       45 customers/day × ₹1,100 ATV × 28 days = ₹13.9 L/mo
Bridal/events:  +1–3/mo × ₹20–50k                       = +₹0.5–1.5 L/mo

Annual revenue band: ₹1.0 – 1.7 crore
Profit @ 20–30% margin: ₹2 – 4 lakh / month to the owner
```

For comparison: India avg salon does <₹50k/mo. A Looks Salon franchise does ₹8–12L/mo. Saloni is a **3–5x outperformer.** They have the cash to pay us and the volume to need automation.

---

## 3. The opportunity (gap analysis + ROI math)

### What they're missing
| Asset | Status | Annual cost of gap |
|---|---|---|
| Website | None — `salonistudio.com` is dead | Lost direct traffic |
| Online booking | None — phone + WhatsApp only | ~15-20% no-show rate |
| Customer database | None — likely a notebook | Cannot retarget 1,000+ past customers |
| Reminder system | None | ~7 no-shows/day at ₹1,100 ATV = **₹2.1 L/mo lost** |
| Loyalty / repeat program | Only ad-hoc Christmas coupons | Repeat-rate suppression |
| Aggregator dependence | On MagicPin/Up To 75/MakeoverZ | 15–25% commission ≈ **₹50k–1L/mo leakage** |
| Bridal deposit collection | None | High-ticket flake risk on ₹15–50k bookings |
| SEO / direct discovery | Invisible — competitors rank above them | Lost top-of-funnel demand |

### What we recover (the pitch math)
| Lever | Conservative | Aggressive |
|---|---|---|
| No-show reduction (24h+2h reminders cut no-shows ~60%) | +₹1.0 L/mo | +₹1.6 L/mo |
| Aggregator off-load (direct bookings via own site) | +₹40k/mo | +₹80k/mo |
| Repeat reactivation (30-day "miss you" message) | +₹50k/mo | +₹1.0 L/mo |
| Bridal lead capture (dedicated landing + deposit link) | +₹30k/mo | +₹1.0 L/mo |
| Review-flywheel (auto-request post-visit) | Compound | Compound |
| **Conservative monthly recovery** | **~₹2.2 L/mo** | **~₹4.4 L/mo** |

**Ask: ₹5k/mo. Recovery: ₹2.2L+/mo. Payback ratio: 44x. That's how we close.**

---

## 4. The product (what we are actually building)

### 4.1 The website — `salonistudiosaket.com`

Five pages, mobile-first (90%+ of traffic on phone), bilingual hero (Hindi + English).

**`/` Home**
- Hero with one of their actual storefront photos (we have 33 in `media/`)
- Headline: *"Saket's most loved unisex salon"* + *"4.9★ from 1,106 reviews"*
- Trust bar: L'Oréal Professional partner | Women-owned | Since [year] | 10am–8pm 7 days
- 6 service tiles (Hair / Skin / Nails / Bridal / Makeup / Spa) → each links to /services anchor
- Floating sticky button: "📅 Book on WhatsApp" (always visible, mobile thumb-zone)
- Insta feed embed (auto-refresh) — pulls latest 6 from @salonistudiosaket
- Reviews carousel — 5–6 best Google reviews (manual curation, swap monthly)
- Map embed + directions

**`/services` Services & pricing**
- Full transparent menu — every service, every price
- Filter chips: Hair / Skin / Nails / Makeup / Waxing
- Each service has: name, duration, price, "Book this" button → WhatsApp deep-link
- This page alone is huge SEO — Saket residents Google "haircut price saket" constantly

**`/bridal` Bridal & events** ← *the highest-margin lead funnel*
- Dedicated landing for ₹15–50k bookings
- Gallery of past bridal work (12 photos from MakeoverZ in `media/listings/`)
- 3 package tiers: Engagement | Reception | Full Bridal (pre-bridal + day-of)
- "Request a quote" form: name, date, package interest, budget — submits to WhatsApp + saves lead
- Optional ₹2,500 deposit link (Razorpay) to lock the date

**`/about` About**
- Owner story (women-owned angle is gold)
- Team photos (we'll need 1 photoshoot pass)
- Salon interior gallery (already have 33 photos)
- Awards / press if any

**`/visit` Visit / Book**
- Full slot picker (Cal.com embed in Phase 2; in Phase 1 just "Book on WhatsApp" button)
- Hours, address, both phone numbers, both Google Maps + Apple Maps deep-links
- Parking info, nearest metro (Saket / Malviya Nagar)
- WhatsApp & call buttons

**Tech stack** — Next.js 16 (App Router) + Tailwind v4, deployed to Vercel free tier. Domain via GoDaddy/Namecheap (~₹800/yr). Insta embed via Instagram Basic Display API or simple iframe widget. Lighthouse target: 95+ mobile.

### 4.2 The WhatsApp automation engine

This is the part with real defensibility. Built on **AiSensy** (BSP) + **Meta WhatsApp Cloud API** + custom **Next.js backend** + **Supabase Postgres**.

**Six message flows (all Meta-pre-approved templates):**

| # | Flow | Trigger | Template type | Per-msg cost |
|---|---|---|---|---|
| 1 | **Booking confirmation** | Customer fills web form OR replies to WA bot | Utility | ₹0.12 |
| 2 | **24-hour reminder** | Cron — booking 24h away | Utility | ₹0.12 |
| 3 | **2-hour reminder** | Cron — booking 2h away | Utility | ₹0.12 |
| 4 | **Post-visit thank you + Google review request** | Cron — visit completed yesterday | Utility | ₹0.12 |
| 5 | **30-day reactivation offer** | Cron — customer last seen 30+ days ago | Marketing | ₹0.86 |
| 6 | **Birthday wish + gift offer** | Cron — DOB matches | Marketing | ₹0.86 |

**Conversational booking bot (Flow 1 expanded):**
```
Customer (any inbound msg) → Bot:
  "Hi! 👋 Welcome to Saloni Studio. What would you like to book?
   1️⃣ Haircut/Styling
   2️⃣ Color/Smoothening/Keratin
   3️⃣ Mani/Pedi
   4️⃣ Facial/Skin
   5️⃣ Bridal/Party Makeup
   6️⃣ Talk to staff"

Customer: "1"
Bot: "Great! For when?
   Today 4pm | Today 6pm | Tomorrow 11am | Tomorrow 2pm | Other date"

Customer: "Tomorrow 2pm"
Bot: "Perfect. Your name + phone please?"

Customer: "Aman 98XXXXXX"
Bot: "✅ Confirmed: Haircut tomorrow 2pm.
   We'll remind you 2hrs before. Reply CANCEL to reschedule.
   See you at Shop 9 & 10, DDA Market Block H, Saket! 📍"
```

Behind the scenes: every customer message is logged → Supabase row created → owner sees in dashboard.

### 4.3 The owner dashboard (`/admin` on the same site, password-gated)

A single-page dashboard the owner / receptionist opens on their phone or desktop:

**Today view** (default landing):
- Today's bookings list — name, service, time, status (confirmed / no-show / completed)
- Tap to mark complete → triggers post-visit message at end of day
- Tap to mark no-show → flags customer in CRM, can trigger different reactivation copy
- "Add walk-in" button → captures walk-in customer for the database

**Customers view**:
- Searchable table: phone, name, last visit, lifetime spend, services taken, tags
- Tags auto-applied: New | Repeat | VIP (₹10k+ lifetime) | Bridal | Lapsed (60+ days)
- Click any row → see full visit history + spend timeline
- Bulk select → "Send WhatsApp campaign" → pick a template → send

**Campaigns view**:
- Pre-built campaign templates: "Festival offer", "Bridal season", "Monsoon hair-care", "Winter facial special"
- Custom broadcast: pick segment (e.g., all bridal leads from last 6 months), pick template, schedule
- Cost preview before send (e.g., "200 messages × ₹0.86 = ₹172")

**Stats view**:
- This week vs last week: bookings, revenue (estimated), no-show rate, new vs repeat ratio
- Top services (by booking count and by revenue)
- WhatsApp engagement: sent / delivered / read / replied
- Funnel: website visits → booking starts → confirmations → completed visits

### 4.4 The cold-pitch leave-behind kit

Three deliverables we hand the owner on the first meeting:

1. **Live mockup** — already-built version of `salonistudiosaket.com` deployed to a preview URL (e.g. `saloni-preview.vercel.app`). Owner sees her own brand live in the browser. *This is the wow.*
2. **One-page PDF proposal** — the ROI math in 1 page, the engagement terms, our contact. Designed to be left on the counter.
3. **2-minute walkthrough video** — Loom of the dashboard + WhatsApp bot in action with sample data. Sent on WhatsApp after the meeting.

---

## 5. Architecture & tech stack

```
┌─────────────────────────────────────────────────────────────────┐
│  CUSTOMER LAYER                                                 │
│  📱 Mobile browser → salonistudiosaket.com                      │
│  💬 WhatsApp → +91 XXXX (dedicated bot number)                  │
└──────────────────┬──────────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────────┐
│  EDGE / FRONTEND                                                │
│  Next.js 16 (App Router) — Vercel (free tier)                   │
│   • /  /services  /bridal  /about  /visit                       │
│   • /admin (password-protected, NextAuth simple credentials)    │
│   • API routes: /api/book, /api/lead, /api/webhook/whatsapp     │
└──────────────────┬──────────────────────────────────────────────┘
                   │
       ┌───────────┴────────────┐
       ▼                        ▼
┌──────────────┐         ┌────────────────────────────┐
│ SUPABASE     │         │ AISENSY API (BSP)          │
│ Postgres DB  │◄────────┤ POST /campaign             │
│              │         │ POST /sendTemplate         │
│ Tables:      │         │ Webhook: inbound msgs      │
│  customers   │         └────────────┬───────────────┘
│  bookings    │                      │
│  leads       │                      ▼
│  messages    │              ┌──────────────────┐
│  campaigns   │              │ META WhatsApp    │
└──────┬───────┘              │ Cloud API        │
       │                      └────────┬─────────┘
       │                               │
       │                               ▼
       │                       Customer WhatsApp ✅
       │
       ▼
┌─────────────────────────────────────────────────────────────────┐
│  AUTOMATION                                                     │
│  Vercel Cron (free):                                            │
│   • Every 1h: scan bookings, send 24h+2h reminders              │
│   • Daily 9pm: send post-visit thank-you + review request       │
│   • Daily 10am: send 30-day reactivation                        │
│   • Daily 8am: send birthday wishes for today                   │
└─────────────────────────────────────────────────────────────────┘
```

### Stack & monthly running cost (paid by salon)

| Component | Choice | Why | Monthly cost |
|---|---|---|---|
| Web framework | Next.js 16 App Router | Server components + cron + auth in one stack | – |
| Hosting | Vercel | Free tier handles all Saket-scale traffic; instant deploys | ₹0 |
| DB | Supabase (Postgres) | Free tier OK to ~5k customers; ₹2k/mo Pro after | ₹0 → ₹2k |
| WhatsApp BSP | AiSensy Basic | India-focused, clean UX, ~₹999/mo | ₹999 |
| WhatsApp messages | Meta Cloud API | ₹0.12 utility / ₹0.86 marketing — pass-through | ~₹230 |
| Domain | salonistudiosaket.com | ₹800/yr ÷ 12 | ₹70 |
| Cron | Vercel Cron | Free tier | ₹0 |
| Auth | NextAuth credentials | Free | ₹0 |
| **Salon's monthly infra cost** | | | **~₹1,300** |
| **Our retainer** | (covers infra + support + monthly content) | | **₹5,000** |
| **Our recurring margin** | | | **~₹3,700/mo** |

### Schema (Supabase)

```sql
customers (
  id uuid pk,
  phone text unique not null,
  name text,
  dob date,
  first_seen timestamptz default now(),
  last_visit timestamptz,
  lifetime_spend_inr int default 0,
  visit_count int default 0,
  tags text[] default '{}',  -- new, repeat, vip, bridal, lapsed
  notes text,
  consent_marketing bool default true,
  source text  -- web, whatsapp, walk-in, referral
)

bookings (
  id uuid pk,
  customer_id uuid fk -> customers,
  service_code text,
  service_name text,
  scheduled_at timestamptz,
  duration_min int,
  status text,  -- pending, confirmed, completed, no_show, cancelled
  amount_inr int,
  notes text,
  created_at timestamptz default now(),
  reminded_24h_at timestamptz,
  reminded_2h_at timestamptz,
  thanked_at timestamptz
)

leads (              -- bridal/quote requests separate from bookings
  id uuid pk,
  phone text,
  name text,
  event_date date,
  package text,
  budget_inr int,
  status text,  -- new, contacted, quoted, booked, lost
  created_at timestamptz default now()
)

messages (           -- audit log of every WA message
  id uuid pk,
  customer_id uuid fk,
  direction text,  -- inbound, outbound
  template_name text,
  body text,
  status text,  -- sent, delivered, read, failed
  sent_at timestamptz default now(),
  meta_msg_id text
)

campaigns (
  id uuid pk,
  name text,
  template_name text,
  segment_query jsonb,  -- e.g. {"tag": "lapsed", "min_spend": 5000}
  scheduled_at timestamptz,
  sent_count int,
  delivered_count int,
  read_count int,
  reply_count int,
  cost_inr int
)
```

---

## 6. Phased rollout

### Phase 1 — Land the deal (Days 1–7)

**Before the meeting:**
- Build the live mockup site (5 pages, real photos, real prices) → deploy to `saloni-preview.vercel.app`
- Print the 1-page PDF proposal
- Record the 2-min Loom

**The pitch meeting:**
- Walk in with a tablet/phone showing the live site — owner sees her brand
- Walk through ROI math (the table in §3)
- Ask for ₹15k as a starter (50% of setup) to lock the deal — full ₹35k due on launch

**Day 1–7 post-signature (no Meta API needed yet):**
- Connect real domain `salonistudiosaket.com`
- Replace WhatsApp buttons with `wa.me/919810732466` deep-links — pre-fill the message
- Set up Google Sheet as temporary booking log (we feed it via web form)
- Set up Google Business Profile properly (claim + verify + add hours/photos/services)
- Train owner+receptionist on basic admin (15 min)

**Outcome by Day 7:** Salon has a live, conversion-optimized website driving WhatsApp bookings. *Already 70% of the value.* If they ghost on Phase 2, we still got paid ₹35k for a week of work.

### Phase 2 — Ship the automation (Days 8–28)

**In parallel with Phase 1 use:**
- Apply for WABA via AiSensy → Meta verifies in 5–15 days
- Submit 6 message templates → Meta approves in 2–4 days each
- Build Supabase schema + admin dashboard
- Build the conversational WhatsApp bot
- Build the cron jobs

**Cutover (Day 25-ish):**
- Switch the website's "Book on WhatsApp" button from `wa.me` link to bot-driven flow
- Migrate Google Sheet bookings into Supabase
- Owner does final UAT on dashboard
- Go live

### Phase 3 — Growth & retention (Month 2+)

Monthly retainer work (we batch this on the 1st of each month):
- 1 monthly campaign push (festival, season, offer)
- Refresh website hero / featured services / new gallery photos
- Review and respond to last month's stats with owner — what's working, what to tweak
- Add 1 small feature per month (loyalty points, referral tracking, Insta DM auto-reply, etc.)

This monthly cadence is what justifies the ₹5k retainer — they're not just paying for hosting, they're paying for **ongoing growth attention**.

---

## 7. Pricing & engagement

| Item | Amount | When |
|---|---|---|
| Setup fee | **₹35,000** | ₹15k on signature, ₹20k on Phase 1 launch (Day 7) |
| Monthly retainer | **₹5,000/mo** | Auto-debit, starts Day 30 |
| WhatsApp message overage (above 1,000 msgs/mo) | **At cost + 20%** | Billed monthly with retainer |
| Bridal package upsell (extra landing per season) | **₹5,000** one-time | Optional |
| Annual photo refresh shoot coordination | **₹3,000** | Optional |

### Risk reversal (closes the cold pitch)
- **30-day money-back on setup** — if she doesn't see clear value in 30 days, full refund of setup fee. We keep the website live for 30 more days as goodwill.
- **No long-term contract on retainer** — month-to-month, cancel anytime with 15-day notice.
- **Performance promise**: if total bookings (ours + walk-ins she logs) don't grow ≥20% in 90 days vs the prior 90 days, **next 3 months retainer is free**.

### What we ask of the salon (be explicit upfront)
1. **GST number or shop establishment license** — required for Meta WABA verification
2. **A dedicated phone number** for the bot — recommend a fresh ₹200 SIM so her existing personal WA stays untouched
3. **30-min interview with owner** — for service descriptions, brand voice, owner story
4. **5 fresh interior/storefront photos** (we have 33 from public sources; she may have better ones on her phone)
5. **Login to Google Business Profile** so we can clean up listings on her behalf

---

## 8. Sales kit deliverables (what we hand the salon)

| Asset | Format | Purpose |
|---|---|---|
| Live mockup website | URL — `saloni-preview.vercel.app` | The wow at the meeting |
| 1-page PDF proposal | Printed + emailed | Leave-behind, decision aid for the owner |
| 2-min Loom walkthrough | Video link via WhatsApp post-meeting | Re-engagement after meeting |
| ROI calculator (Google Sheet) | Editable Sheet | Owner can plug in her own numbers |
| Engagement contract | Simple 2-page agreement | Signed via DocuSign or printed |
| Welcome kit (post-signature) | PDF + WhatsApp checklist | Onboarding her on what we need from her |

---

## 9. Risks & mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Owner doesn't open the door (cold pitch fails) | High | Lead with the live mockup; women-owned-by-women-owner pitch if you have a partner; offer first month retainer free |
| Meta rejects WABA application | Low (5%) | Phase 1 already delivers 70% of value via wa.me — we don't depend on it for Day-7 launch |
| Owner doesn't have GST | Medium | Shop establishment license also works for Meta verification |
| Templates get rejected by Meta | Medium | Standard salon templates are well-trodden; AiSensy has approved-template library to copy from |
| Owner finds Zenoti/DINGG and asks "why not just buy that?" | Medium | Counter with: (a) we built her brand, those are generic; (b) total cost is comparable; (c) no DIY learning curve — fully done-for-you |
| Owner wants to host own infrastructure | Low | Offer "self-hosted" option at ₹50k flat, no retainer. Most won't take it. |
| Customer messages spike beyond included credits | Low | Auto-billed at cost + 20%, transparent in monthly invoice |
| Phase 1 ships, Phase 2 never closes | Medium | Phase 1 alone is profitable (₹35k for ~5 days). Frame retainer as "we keep growing this for you." |

---

## 10. Media inventory (what we have to work with)

Located in `media/` of this directory:

### Original sources (pre-existing)
- `media/Screenshot 2026-05-06 at 9.17.31 AM.png` — Google Maps card overview
- `media/Screenshot 2026-05-06 at 9.17.58 AM.png` — Google reviews (Cherise, Shruti)
- `media/Screenshot 2026-05-06 at 9.18.19 AM.png` — Google reviews (Sudhanshu, sanjib)
- `media/unnamed (1).jpg` — Storefront with New Year 2024 decorations

### Downloaded for the build (this session)
- `media/google_maps/saloni_gmaps_01.jpg` through `_12.jpg` — **12 high-res photos** (~2.4 MB total) from Google Business Profile via MagicPin proxy. Includes storefront, interior, decor, signage. **Use these for the website hero, /about, /visit pages.**
- `media/listings/saloni_gallery_01.jpeg` through `_21.jpg` — **21 photos** (~5.3 MB) from MakeoverZ profile. Mix of bridal makeup, hair styling, interior. *Caveat: MakeoverZ is an aggregator; spot-check each photo for relevance — some may be stock/template imagery vs. actual Saloni work. For the bridal page, hand-pick the 6–8 best.*

### Still needed (ask owner on Day 1)
- 3–5 fresh, high-res storefront + interior photos taken in daylight (current photos are mostly evening/decorated)
- Owner photo for `/about` (women-owned story is the brand)
- 1 team group photo
- 6–10 bridal/before-after gallery photos that the owner confirms are **Saloni work** (vs aggregator stock)
- Logo file (vector if possible) — currently we'd have to recreate from storefront sign

### Could not retrieve
- `@salonistudiosaket` Instagram media — Instagram blocks unauthenticated scraping. Will need owner to log in once and we use Insta Basic Display API embed for live feed on the homepage. Or she can DM us the media files directly.

---

## 11. Open questions for the user (project owner, not the salon)

1. **Domain registrar of choice?** Default: GoDaddy India (~₹800/yr), but Namecheap or Cloudflare are cheaper if you have accounts.
2. **Razorpay or Stripe for the bridal deposit link?** Razorpay is the default for India and has UPI; recommended.
3. **Brand fonts — pull from L'Oréal palette to look "premium salon", or design fresh?** I'd recommend a fresh palette that nods to L'Oréal but isn't a clone (gold + rose + cream usually works well for Indian salons).
4. **Are you handling the cold pitch alone, or do you want me to draft the pitch script + objection-handling guide too?**
5. **Once Saloni is live and we have proof, do you want me to identify the next 5 Saket salons to pitch with the same playbook?** (You said single-client deal for now, but the playbook is reusable.)

---

**End of spec.** Approve this and the next deliverable is the live mockup site + 1-page PDF + Loom walkthrough.
