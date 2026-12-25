<h1 align="center">Smeet Jariwala — Portfolio</h1>

<p align="center">
  <b>A hand-built, zero-framework portfolio — plain HTML, CSS &amp; JavaScript. No build step, no dependencies, works fully offline.</b>
</p>

<p align="center">
  <a href="https://smeet-jari18.github.io/"><img alt="Live site" src="https://img.shields.io/badge/LIVE-smeet--jari18.github.io-FF6B35?style=flat-square&logo=github&logoColor=white"></a>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-ZERO%20·%20NO%20BUILD-111?style=flat-square">
  <img alt="Profile views" src="https://komarev.com/ghpvc/?username=smeet-jari18&label=VIEWS&color=FF6B35&style=flat-square">
</p>

<p align="center"><i>( PORTFOLIO — 2026 ) · Surat, Gujarat, IN · Open to internships</i></p>

---

<p align="center">
  <img src="assets/img/readme-hero-light.jpg" alt="Portfolio hero — light mode" width="860">
</p>
<p align="center">
  <img src="assets/img/readme-hero-dark.jpg" alt="Portfolio hero — dark mode" width="860">
</p>

## ✨ What makes it different

| | |
|---|---|
| 🧑‍🚀 **Dynamic Island navbar** | Shrinks to a pill with the live IST clock on scroll, expands on hover, morphs into notifications (*email copied*, *form sent*, *opening WhatsApp*…), shows the current section + a reading-progress ring, and turns into a full menu on mobile |
| 👀 **Living avatar** | Eyes follow your cursor (and touch), random blinking, idle look-around — gets drowsy after ~20s, sleeps with floating *Zzz* after ~40s, goes cross-eyed + blushes when you boop it, winks on project-card hover, and **actually sleeps at night (12 AM–7 AM IST)** |
| 🪐 **Solar-system Connect** | Contact links orbit as planets in brand colours with three particle styles that rotate automatically — and the orbit speeds (45s / 60s / 90s) were computer-tested so the planets **never line up** |
| ⌨️ **Rotating hero line** | Six one-liners that type → hold → delete → loop, each in its own colour, auto-fitted so they never wrap |
| 🎞️ **Moments strip** | A drifting polaroid strip of 14 real photos — hover turns a photo black &amp; white and slides up its story, click opens it big |
| 📜 **Certificates gallery** | 12 certificates in a zigzag layout with filters, verify links, LORs and an offer letter — all data-driven from one config file |
| 🌗 **Dark mode** | Full dark theme (saved in `localStorage`), the island keeps its look in both themes |
| ♿ **Polish** | Zero sideways scroll on 10 screen widths (320→768px), keyboard accessible, respects `prefers-reduced-motion`, SEO + social-share meta, custom "SJ." favicon set |

## 📊 The person behind it

- 🏆 **2nd place — HackCult '26** at IIT Gandhinagar (1st runner-up, with *LiFE Mitra Gujarat*)
- 🌍 **National finalist — CodeNova India '26**
- 🎖️ **12 certificates** · **5 hackathons** · CodeAlpha Python internship (Nov 2026)
- 💼 Open to **internships** — [WhatsApp](https://wa.me/916359784583) · [Email](mailto:jariwalasmeet8@gmail.com) · [LinkedIn](https://www.linkedin.com/in/smeet-jariwala-98b0043a5/)

## 🛠 Tech

| Layer | Choice |
|---|---|
| Structure | HTML5 — one `index.html`, section-by-section comments |
| Design | CSS3 — custom properties, grid, animations, full dark theme |
| Behaviour | Vanilla JavaScript (ES6) — `config.js` → `main.js` → `hero-rot.js` |
| Fonts | Instrument Serif · Manrope · JetBrains Mono · Caveat (self-hosted woff2) |
| Backend | **None** — the contact form posts to Formspree, everything else is static |
| Hosting | GitHub Pages |

## 🗺 Site map

| # | Section | What's inside |
|---|---|---|
| 01 | **Hero** | Name, role, rotating sentence, live IST clock, photo with eye-follow avatar sticker |
| 02 | **About** | Stats (5 hackathons · 12 certificates · 2nd place HackCult) + story |
| 03 | **Skills** | Brand-colour pills: Python, Dart, JavaScript · Flutter, HTML, CSS · FastAPI, Supabase, Firebase, PostgreSQL · AI Integration, Git, GitHub — with 3 motion modes |
| 04 | **Work** | 5 project posters: LiFE Mitra (featured) · BrandGuard · Expense Tracker · CricketHub · Blood Bridge (in progress) — with a poster-viewer mode (‹ › counter, arrow keys, swipe) |
| 05 | **Journey** | Education + milestones, newest first |
| 06 | **Certificates** | Zigzag gallery, category filters, "Show more", verify links, LOR docs |
| 07 | **Moments** | Drifting polaroid strip (14 photos), hover → story, click → big view |
| 08 | **Connect** | Solar-system planets: WhatsApp · LinkedIn · GitHub · Email · Resume (CV PDF) — plus a working Formspree contact form |

## 🚀 Run it

```bash
# clone and open — that's it
git clone https://github.com/smeet-jari18/smeet-jari18.github.io.git
cd smeet-jari18.github.io
# double-click index.html  (or use VS Code Live Server)
```

No install. No build. Everything — fonts, images, icons — is inside the folder.

## ⚙️ Make it yours (the 10-minute tour)

Everything personal lives in **`js/config.js`** — links, WhatsApp number, CV path, certificates, moments, particles:

```js
whatsapp: "916359784583",              // wa.me link
cv: "assets/cv/Smeet_Jariwala_Resume_Final.pdf",
formEndpoint: "https://formspree.io/f/xxxx",  // contact form → your inbox
certificates: [ { title, issuer, date, category, file, verify, … } ],
moments:      [ { photo, caption, place, story, wide } ],
particles:    "loop",                  // loop | dust | trail | spark | off
```

- **Certificates:** drop an image/PDF in `assets/certificates/`, add one block in `config.js`. Filters, counts, "Show more" and the viewer build themselves.
- **Moments:** drop a ~700px photo (plus an optional `-full` big copy) in `assets/moments/`, add a block. Empty the list → the strip hides itself.
- **Projects:** posters live in `assets/img/projects/` as `name.jpg` + `name-960.jpg` (16:9). Text sits in `index.html` under `<!-- 01 … -->` comments.
- **Colours & fonts:** top of `css/style.css` under `:root { … }`.
- **Try features live:** append `?night=1`, `?particles=choose` or `?skills=choose` to the URL (visitors never see the switchers).

<details>
<summary><b>📜 Full changelog (v52 → v58)</b></summary>

- **v52** — About stats updated; BrandGuard Gemini AI mention; LinkedIn + Instagram links added.
- **v53** — Journey newest-first; EBC core member; CodeAlpha internship marked complete (1–30 Nov 2026); footer gets Certificates.
- **v54** — Dynamic Island: poster-viewer mode, dark-mode button, progress ring.
- **v55** — Island quick actions removed (as requested); island back to classic behaviour.
- **v56** — Blood Bridge joins Work as project 05 (full-width row, "In progress").
- **v57** — Rotating hero sentences (`js/hero-rot.js`, six colours, auto-fit, screen-reader support); WhatsApp + CV go live.
- **v58** — Hero statement block (headline + rotating line full-width below the status line); `config.js?v=58` cache-bust so the new Moments photo loads everywhere.
</details>

## 📬 Reach out

<p align="center">
  <a href="https://wa.me/916359784583"><img alt="WhatsApp" src="https://img.shields.io/badge/WhatsApp-%2B91%2063597%2084583-25D366?style=flat-square&logo=whatsapp&logoColor=white"></a>
  <a href="mailto:jariwalasmeet8@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-jariwalasmeet8-D14836?style=flat-square&logo=gmail&logoColor=white"></a>
  <a href="https://www.linkedin.com/in/smeet-jariwala-98b0043a5/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-Smeet%20Jariwala-0A66C2?style=flat-square&logo=linkedin&logoColor=white"></a>
  <a href="https://smeet-jari18.github.io/"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-smeet--jari18.github.io-FF6B35?style=flat-square&logo=googlechrome&logoColor=white"></a>
</p>

---

<p align="center">
  <i>Designed &amp; built by hand — every animation, every pixel. © 2026 Smeet Jariwala</i><br>
  <i>⭐️ Star this repo if the site made you smile.</i>
</p>
