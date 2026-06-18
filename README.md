# O'Connor & Sons Electric — Website

A 5-page, fully responsive marketing site. No build step, no dependencies — just open the files in a browser or upload them to any web host.

## Files

```
oconnor-electric/
├── index.html      Home
├── services.html   Services + how-we-work
├── about.html      Family story + stats
├── reviews.html    All customer reviews
├── contact.html    Contact info + estimate form + map
├── styles.css      Shared design system (edit colors/spacing here)
├── main.js         Shared interactions (nav, dark mode, animations)
└── images/         ← add your photos here (see below)
```

## ⚠️ Add the 3 photos (required for the site to look complete)

Save photos into the `images/` folder. Two slots use a normal `<img>`; the gallery/team
tiles use a one-line swap (see "Adding a gallery photo" below).

**Direct `<img>` slots** — save with these **exact names**:

| Save as                  | Use the photo of…                          | Appears on            |
|--------------------------|--------------------------------------------|-----------------------|
| `images/electrician.jpg` | the electrician wiring a box (hands/tools) | Home hero, About page |
| `images/sf-skyline.jpg`  | the San Francisco / Bay Area skyline       | Home "service area" band |

**"Recent Work" gallery (Home)** — suggested files: `work-1.jpg` … `work-6.jpg`
(panel upgrade, EV charger, recessed lighting, outdoor lighting, troubleshooting, wiring/outlets).

**"Meet the Family" (About)** — suggested files: `team.jpg` (Tom & sons), `van.jpg` (work van), `onjob.jpg`.

Until you add them, the site looks complete — it shows clean, captioned navy tiles instead of broken images.

### Adding a gallery / team photo (one line)

Each tile looks like this:

```html
<div class="shot reveal"><span class="shot-ic">…icon…</span><span class="cap">Panel Upgrades<small>…</small></span></div>
```

To show a real photo, add `has-photo` to the class and point to the file:

```html
<div class="shot reveal has-photo" style="background-image:url('images/work-1.jpg')"><span class="shot-ic">…</span><span class="cap">Panel Upgrades<small>…</small></span></div>
```

The caption stays; the icon hides automatically. That's it.

> Tip: For best performance, resize photos to ~1600px wide and save as JPG (or convert to WebP and update the `src` references).

## How to preview

- **Quick look:** double-click `index.html`.
- **Recommended (so the map + fonts behave exactly like production):** run a tiny local server from this folder, e.g. with VS Code's "Live Server" extension, then open `http://localhost:5500`.

## Features built in

- Fully responsive (375 / 768 / 1024 / 1440px), mobile-first
- **Light & dark mode** with a toggle (remembers the visitor's choice)
- Elegant, GPU-friendly animations: hero "current-charge", scroll reveals, animated stat counters, signature electrical "current" dividers, hover micro-interactions
- **Respects `prefers-reduced-motion`** — animations switch off for users who ask
- Click-to-call everywhere + a sticky "Call Now" bar on phones
- Accessible: skip link, keyboard focus rings, aria labels, AA color contrast

## Things you should update (search for these)

1. **Business hours** — `contact.html` currently says *"Mon–Sat, by appointment · call for same-day availability."* Replace with your real hours.
2. **"Leave a Google Review" button** — `reviews.html` links to `#`. Replace with your Google Business review link.
3. **Service-area city list** — `index.html` lists Peninsula cities; trim/expand to match where you actually work.
4. **Contact form** — it currently opens the visitor's email app pre-filled to `oconnorelectric@comcast.net` (works with zero setup). For a true "submit" form that lands in your inbox automatically, connect a free form service (e.g. Formspree) — I can wire that up in ~5 minutes if you want it.
5. **Logo** — a clean text + lightning-bolt wordmark is used. Swap in a real logo image anytime.

## Notes on accuracy

- Positioned as **Palo Alto & the SF Bay Area Peninsula** to match your real address (849 Clara Dr, Palo Alto). Adjust wording if you want to emphasize San Francisco specifically.
- All reviews are your real Google reviews (lightly trimmed for length on the home page; full text on the Reviews page).
