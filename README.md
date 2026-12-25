# Smeet Jariwala | Portfolio Website

The site is plain HTML, CSS and JavaScript, with no framework and no build step.
It works fully offline: fonts, images and icons are all stored inside this folder.

```
smeet-portfolio/
├── index.html          ← all page content (text, projects, journey)
├── css/style.css       ← all design (colors, fonts, layout, animations)
├── js/config.js        ← ⭐ YOUR LINKS: edit this file first
├── js/main.js          ← interactions (clock, island navbar, avatar eyes, form...)
├── js/hero-rot.js      ← rotating hero sentences (type → hold → delete → loop)
└── assets/
    ├── fonts/          ← Instrument Serif, Manrope, JetBrains Mono, Caveat
    ├── img/            ← photos, avatar, favicon, social share image
    └── cv/             ← CV PDF (Download CV / Resume links)
```

---

## 1. Website kaise kholein (how to open)

**Easiest:** double-click `index.html` and it opens in your browser.

**Best (recommended):** open the folder in VS Code and use the **Live Server** extension
(right-click `index.html` → "Open with Live Server").

---

## 2. Apne links lagao (add your links): `js/config.js`

Open `js/config.js` and fill in:

| Field | Example |
|---|---|
| `whatsapp` | `"919876543210"` (91 + number, digits only) |
| `linkedin` | `"https://www.linkedin.com/in/your-id"` |
| `github` | `"https://github.com/your-id"` |
| `instagram` | `"https://www.instagram.com/your-id"` |
| `cv` | `"assets/cv/Smeet-Jariwala-CV.pdf"` (put the PDF in `assets/cv/` first) |
| `projects.brandguard` etc. | the live link or GitHub repo of each project |

Agar koi link khaali (`""`) chhod doge, toh website crash nahi hogi. Click karne par
"link coming soon" ka chhota message aayega.

---

## 3. Contact form ko email se jodo (connect the form)

The form already works without any setup: it opens the visitor's email app with the message pre-filled.

To receive messages **directly in your Gmail** (better):
1. Go to **https://formspree.io** and sign up for free with `jariwalasmeet8@gmail.com`.
2. Click **New Form** and copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Paste it into `js/config.js`: `formEndpoint: "https://formspree.io/f/abcdwxyz"`.
4. Done. Every message will now arrive in your inbox.

---

## 4. Beard wala avatar lagana hai? (optional)

A beard + mustache version of the avatar is already included. In `index.html`:
- replace `assets/img/avatar-eyeless.webp` → `assets/img/avatar-eyeless-beard.webp`
- replace `assets/img/avatar-thumb.webp` → `assets/img/avatar-thumb-beard.webp` (3 places, in the navbar)

The eye-tracking keeps working because the eyes are in the same position.

---

## 5. Text badalna (editing content)

Everything is in `index.html`, section by section. Each section starts with a comment:
`<!-- ============ HERO ============ -->`, `ABOUT`, `SKILLS`, `WORK`, `JOURNEY`, `CONNECT`, `FOOTER`.
Just change the text between the tags.

**Colors and fonts** are at the top of `css/style.css` under `:root { ... }`.

---

## 6. Free me online kaise daalein (deploy for free)

**Option A: Netlify (easiest, 1 minute)**
1. Go to https://app.netlify.com/drop
2. Drag and drop the whole `smeet-portfolio` folder.
3. You get a live link instantly, and you can rename it, e.g. `smeet-jariwala.netlify.app`.

**Option B: GitHub Pages**
1. Create a repo named `your-username.github.io` and upload all the files.
2. Go to Settings → Pages → Source: `main` branch.
3. Your site will be live at `https://your-username.github.io`.

**Option C: Vercel.** Import the GitHub repo at https://vercel.com (no settings needed).

---

## Favicon

The "SJ." monogram (cream Instrument Serif italic on an ink circle, with a vermilion dot) is in `assets/img/`:
`favicon.svg`, `favicon.ico` (16/32/48), `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png` (iPhone home screen),
`icon-192.png` / `icon-512.png` (Android, via `site.webmanifest`). A copy of `favicon.ico` also sits in the root folder for old browsers.

---

## Features

- Live **date, day and IST time** in the top strip, the navbar and the footer
- **Dynamic Island navbar**: shrinks to a pill with the time when you scroll down, expands on hover or scroll-up, and turns into a full menu on mobile
- **Avatar whose eyes follow your cursor** (and your touch on mobile), with random blinking and an idle look-around
- **Solar-system connect section**: planets orbit the sun and pause when you hover over them
- Contact form with validation, a success state, Formspree support and a mailto fallback
- Scroll-reveal animations, counters and animated project mock-ups
- Fully responsive (mobile, tablet, desktop), keyboard accessible, and respects "reduce motion"
- SEO and social-share meta tags, plus a favicon

### New: Island Live Activities
- On scroll, the island pill shows the **current section** (e.g. `03 · WORK`) and a **progress ring** around the avatar that fills as you read
- The island **morphs into a little notification** for actions: email copied, form sending / sent / failed, opening WhatsApp, LinkedIn or GitHub, downloading the CV, and "coming soon" for links that are not added yet
- A **Copy email** button sits under the email address

### New: Avatar personality
- **Night mode (12 AM – 7 AM IST)**: the avatar sleeps with floating "Zzz", the note says *"shh… Smeet is asleep"*, and the status changes to **ASLEEP · REPLIES AFTER 7 AM**. Tap the avatar to wake him up
- **Idle**: drowsy after about 20 seconds without movement, asleep after about 40 seconds; moving the mouse wakes him up, surprised
- **Click / tap the sticker**: boop! He squishes, goes cross-eyed and blushes, with a different line on each tap
- **Winks** when you hover a project card or the hero buttons
- **Happy** (^ ^ eyes, blush, sparkles) and says thanks by name when you come back to the top after sending a message
- Preview the modes without waiting: add `?night=1` (night) or `?night=0` (day) to the URL

### Fits every phone width
Tested on 320, 344, 360, 375, 390, 412, 430, 480, 600 and 768 px wide screens (small Androids, iPhone SE, Galaxy, Pixel, iPhone Pro Max, tablets), with **zero sideways scrolling**:
- The top strip text scales with the screen; "IST" hides on very small phones (under 350px)
- Buttons, stats, project mock-ups, chips and the solar system resize smoothly
- The big email address always stays on one line
- In landscape the mobile menu becomes compact so it fits the short screen

### Solar system timing
The three orbits turn at **45s / 60s / 90s** (a 4 : 3 : 2 speed ratio), and the two planets on each orbit are **not** placed exactly opposite each other.
These values were computer-tested over a full cycle: **no 3 planets ever line up with the sun**, so the planets never bunch into one line (before, all 6 lined up about once a minute).
The pattern repeats every 3 minutes. If you edit the `--d` (speed) or `--a` (angle) values in the Connect section of `index.html`, this guarantee no longer holds.


---

## Work: project posters (apne posters kaise badlein)

- **Layout B · Featured:** the first project is wide (poster left, text right, class `project--featured`), the other three sit in one row. Order (recruiter priority): LiFE Mitra → BrandGuard → Expense Tracker → CricketHub. To change order, move the `<article>` blocks in `index.html` and move `project--featured` to the new first one.
- Posters live in `assets/img/projects/`. Each poster has **two files**: `name.jpg` (full HD, used in the big view and on sharp/retina screens) and `name-960.jpg` (smaller, for normal screens), e.g. `lifemitra.jpg` + `lifemitra-960.jpg`.
- **Size:** 16:9. Best: 1920 × 1080 or bigger (even 3840 × 2160). Save the full file as high-quality JPG and also a 960 px wide copy. The browser picks the right one automatically.
- Clicking a poster opens it big (same viewer as certificates), with an "Open project ↗" link taken from the card's arrow button.
- Card text is in `index.html` inside `<!-- 01 BrandGuard -->` … `<!-- 04 Expense -->`: context line (`project__ctx`), description, 3 key points (`project__feats`) and tech tags.
- Arrow links come from `projects` in `js/config.js` (BrandGuard → live app, others → GitHub repos).

## Certificates section (apne certificates kaise daalein)

The section sits between **Journey** and **Contact** (navbar: Home · About · Skills · Work · Journey · **Certificates** · Contact).
Everything is controlled from **`js/config.js` → `certificates: [ ... ]`**; you never need to touch the HTML.

**Layout: zigzag.** Each certificate is one row: the certificate on one side, its details on the other, switching sides
every row. The first **4** rows show; the rest sit behind a **"Show 5 more certificates ↓"** button
(change the number with `certificatesShown: 4`). On phones the certificate sits on top and the details below.

**Step 1:** Put the certificate image (`.jpg`, `.png` or `.webp`, ideally about 1600px wide) or PDF in **`assets/certificates/`**.
Use a simple file name, e.g. `codealpha-python.jpg`.

**Step 2:** Add one block per certificate in `js/config.js`:

```js
{
  title: "Machine Learning Foundations",   // last word turns orange + italic
  issuer: "Coursera",                       // its initials become the round logo (CO)
  mark: "CO",                               // optional: your own logo letters
  date: "Mar 2026",
  category: "AI & ML",                      // filter buttons are made from these
  badge: "",                                // optional pill, e.g. "Winner", "2nd Place", "Offer Letter"
  description: "Completed a 4-week course on the basics of machine learning.",   // ONE simple sentence
  built: "",                                // optional "What I built" box: "Project: one line · Tech"
  facts: [["Length", "4 weeks"], ["Skills", "Regression, classification"], ["Completed", "12 Mar 2026"]],
  id: "ABC123XYZ",                          // optional, "" to hide
  file: "assets/certificates/ml-foundations.jpg",
  verify: "",                               // optional verification link → "Verify ↗"
  featured: false                           // true = round seal on the certificate (use for your best one)
},
```

**Writing good details (short + clear)**
- `description`: one sentence, about 12–20 words: *what it was* + *what you did / achieved*.
- `facts`: 2–4 pairs. Good labels: Result, Round, Format, Theme, Venue, Date(s), Duration, Skills, Role.
- `built`: project name + what it does + tech, e.g. `"BrandGuard: AI tool that flags off-brand content · Flutter, FastAPI, OCR"`.
  For volunteering, set `builtLabel: "What I did"`.

**Good to know**
- Don't forget the **comma** between two `{ ... }` blocks.
- `file` can be an image (opens in a popup with Download, plus Verify if set), a PDF, or a link (these open in a new tab).
  If `file` is `""`, the row shows a neat placeholder and the button says "Coming soon".
- A badge containing "Letter" shows as an outline pill, and the button says **View letter** / "Student ID".
- Tall documents (like an offer letter) open automatically in a narrower viewer.
- The count, filter buttons and their numbers update automatically. Filters appear only with 2+ categories,
  and when a filter is on, all matching rows show (no "Show more").
- Empty list `certificates: []` → the whole section and its navbar link hide, and Contact becomes 05 again.
- Optional: `logo: "assets/certificates/coursera-logo.png"` uses a real logo instead of the letters.

**Currently on the site (9):** HackCult 2026 Hackathon, 2nd Place (featured) · Hackdays Delhi (with Verify link) · INDUX 5.0 National Hackathon ·
Python Programming Internship, CodeAlpha (offer letter) · Let's Talk IP: IPR Awareness (NIPAM, IP Office India & GUJCOST) ·
Ignite India Programme (Wadhwani Foundation) · AWS Cloud Club Kickoff · TechSprint Hackathon Volunteer · Alumni Reunion Appreciation.

### Certificates: order, LOR and Student ID

- **Order = priority for recruiters.** Strongest first: wins and national ranks → internship → other hackathons → tech learning → programmes → volunteering. Only the first 4 show before "Show more", so keep your best 4 on top.
- **Extra documents (LOR, offer letter …):** add `docs: [{ label: "Letter of Recommendation", button: "View LOR", file: "assets/certificates/....jpg" }, ...]`. Each one gets a small link next to the main button and opens in the same viewer.
- **Project links (GitHub / live demo):** add `links: [{ label: "Code", url: "https://github.com/..." }, { label: "Live app", url: "https://...", kind: "live" }]`. They show under "What I built" (GitHub icon, or a green dot for live apps).
- **`idLabel: "Student ID"`** changes the small "Credential ID" text under a certificate.

## Moments: photo strip (apni photos kaise daalein)

A polaroid photo strip right after **Certificates** (before Connect). It slides **right → left all the time** at a calm speed.
Hover a photo → it turns **black & white** and its **story slides up**. Click (or tap on phones) → the photo opens bigger.

**Already filled with 13 of your photos** (HackCult '26, INDUX 5.0, Crictracker SSIP grant, Startup Competition, Vicharotsav 2026, Tech Globe Fest, IIT Gandhinagar, Kalakunj).
Every photo has two files in **`assets/moments/`**: `name.jpg` (small, about 700px, for the strip) and `name-full.jpg` (about 1400px, for the big view).

**To add or change a photo**

**Step 1:** Put the photo in **`assets/moments/`**. A small copy (about **700px wide**) keeps the site fast; a bigger `-full` copy is optional.

**Step 2:** In `js/config.js` → `moments: [ ... ]`, add one block:

```js
{ photo: "assets/moments/hackcult-team.jpg",        // small photo in the strip
  full:  "assets/moments/hackcult-team-full.jpg",   // optional: bigger copy for the click view
  caption: "We won!",                               // 2–4 words, handwritten style
  place: "HackCult '26 · IIT GN",                   // small label under it
  story: "Our four-member team at IIT Gandhinagar, 1st Runner-up at HackCult '26 with LiFE Mitra Gujarat.",  // one sentence, on hover
  wide: true },                                     // optional: true = landscape (4:3), "pano" = very wide (16:9)
```

**Good to know**
- Order in the list = order in the strip. Mix events so two photos of the same event don't sit side by side.
- Card shapes: normal = portrait 4:5, `wide: true` = 4:3, `wide: "pano"` = 16:9. Crop the small photo to that shape for the best look.
- Speed: `momentsSpeed: 52` (pixels per second). 40 = slower, 70 = faster.
- `moments: []` (empty) hides the whole strip.

## Connect particles (solar system)

Every planet in the Connect section leaves small particles in its own brand colour (WhatsApp green, LinkedIn blue, and so on). They sit behind the planets, never cover the logos or tooltips, and only run while the section is on screen.

- Change the style in `js/config.js` → `particles: "loop"`
  - `"loop"`: switches by itself A → B → C → A … (default). Time per style: `particlesLoopSeconds: 15`
    (counted on the orbit's movement, so it waits while the mouse is on the planets; orbit speeds are not changed)
  - `"dust"`: A, tiny moons circling each planet
  - `"trail"`: B, comet tail behind each planet
  - `"spark"`: C, sparkles floating out of each planet
  - `"off"`: no particles
- **Try them live:** open the site with `?particles=choose` at the end of the link (e.g. `index.html?particles=choose`). A small switcher appears at the bottom. Normal visitors never see it.
- Visitors who turn on "reduce motion" on their device get no particles.

## Skills

The Skills section lists: Python, Dart, JavaScript · Flutter, HTML, CSS · FastAPI, Supabase, Firebase, PostgreSQL · AI Integration, Git, GitHub.
Logos are the real brand logos (Simple Icons, free to use). They are dark by default and show their **own brand colour on hover**.

- Edit the list in `index.html` → `<section id="skills">`. One skill = one line:
  `<li class="pill" style="--brand:#3776AB"><svg aria-hidden="true"><use href="#s-python"/></svg>Python</li>`
  (`pill--solid` = the dark highlighted pill, `--brand` = colour on hover)
- Motion: `js/config.js` → `skillsMotion: "wave"`
  - `"wave"`: pills pop in one after another when you scroll to them (default)
  - `"float"`: pop in, then every pill bobs gently
  - `"magnet"`: pop in, then on a computer the pills lean towards the mouse
  - `"off"`: no motion
- **Try them live:** add `?skills=choose` to the link. A small switcher appears at the bottom.

## Changelog v52
- About section text and stats updated (5 Hackathons, 12 Certificates, 2nd Place at HackCult).
- BrandGuard: Gemini AI API mentioned; poster tech chip Next.js → FastAPI.
- Daily Expense Tracker poster: Local Storage chip → Supabase.
- LinkedIn and Instagram links added in `js/config.js` (CV still to add: put the PDF in `assets/cv/` and set `cv`).

## Changelog v53
- Journey: newest first, added EBC core member and Class 10 (St. Xavier's High School); Class 11–12 now 2023 — 2025; CodeAlpha internship marked complete (1–30 Nov 2026).
- Hero "Currently" line updated.
- Footer navigation now includes Certificates, with Connect numbered 06.

## Changelog v54 (Dynamic Island)
- **Poster viewer mode:** when a project poster is open big, the island shows a small thumbnail, the project name, a counter like "02 / 04" and ‹ › buttons. Arrow keys and swipe (on phones) also move between posters. Closing the poster brings the normal island back.
- **Dark mode:** a small sun/moon button in the island (next to the menu button on mobile). The choice is saved in `localStorage` (`sj-theme`). Light is the default. The island, footer, popups, Polaroids and planets keep their original look in dark mode.
- Short landscape phones: the menu shows links in two columns so everything fits.

## Changelog v55
- Island quick actions (Copy email / Download CV on hover and in the mobile menu) removed, as requested. The island is back to its old behaviour, plus Poster viewer mode and the Dark mode button.

## Changelog v56
- Work: added **Blood Bridge** as project 05 (poster `assets/img/projects/bloodbridge.jpg` + `-960.jpg`, link in `js/config.js` → `projects.bloodbridge`). It is marked **In progress**: the front-end prototype is built, the backend is still pending.
- Work layout pattern: full-width row (01 LiFE Mitra) → three columns (02–04) → full-width row (05 Blood Bridge). For a new project, keep the pattern: the next three go in columns (plain `project`), then the next one is a full-width row (`project project--featured`).

## Changelog v57
- **Rotating hero sentences** — new `js/hero-rot.js`: six one-liners type → hold → delete → loop. Each sentence has its own colour via `--c1 … --c6` in `css/style.css`, with a light shade and a dark shade so both themes stay readable. The line auto-fits so it never wraps, respects `prefers-reduced-motion`, and all six sentences are exposed to screen readers (`#allLines`).
- **WhatsApp + CV live** — `js/config.js`: `whatsapp: "916359784583"` (WhatsApp planet opens `wa.me/…`) and `cv: "assets/cv/Smeet_Jariwala_Resume_Final.pdf"` (Resume planet downloads the PDF). The PDF lives in `assets/cv/`.

## Changelog v58
- **Hero statement block** — the main headline ("Building practical digital solutions through code, creativity, and continuous learning.") and the rotating line now sit in a full-width block (`grid-column: 1/-1`) below the status line, so the top of the hero stays clean and the headline fills the space above the scroll cue.
- CSS served as `style.css?v=58`.
