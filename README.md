# Fighting Choice Gurugram — Interactive Conversion Landing Page

A fast, zero-dependency, config-driven mobile-first landing page prototype built to solve conversion leaks on multi-branch gym websites:

* **Responsive Mobile Navigation:** Clean accessible hamburger drawer on mobile (`375px+`) and sticky desktop navigation.
* **Interactive Scroll-by-Discipline Showcase:** Scroll-tracked chapters for **MMA, Muay Thai, Boxing, Kickboxing, BJJ & Wrestling, and Taekwondo**, with per-discipline track previews (`First-Timer Trial`, `Fitness & Fat Loss`, `Fighter Track`) and one-click trial pre-selection.
* **Branch Selector (Sector 110 & Sector 28):** Clean branch switcher with direct Google Maps links and trial routing.
* **Transparent Membership Overview:** Clear plan cards (`Monthly`, `Quarterly`, `Half-Yearly`, `Annual`) linked directly to trial booking.
* **60-Second WhatsApp Trial Builder:** Formats a structured lead message (`Program`, `Discipline`, `Centre`, `Slot`, `Name`) ready for one-tap WhatsApp or clipboard copy.

---

## Project Structure

```text
fighting-choice-gurugram/
├── index.html                        # Semantic structure & accessible landmarks
├── assets/                           # Local studio imagery (no broken external links)
└── src/
    ├── app.js                        # Scroll observer, interactive builders & event wiring
    ├── config/
    │   └── fightingChoiceGurugram.js # Reusable data config (swap to clone for other branches/niches)
    └── styles/
        └── theme.css                 # Responsive dark editorial design system
```

---

## Run Locally (Windows / Python)

Because this project uses standard ES modules (`type="module"`), serve it over a local HTTP server rather than opening `index.html` via `file://`:

```powershell
cd C:\Users\Manthan\.gemini\antigravity\scratch\fighting-choice-gurugram
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser (and test mobile layout via DevTools `Ctrl+Shift+M` at `375px` width, or open on your phone on the same Wi-Fi using your PC's local IP).

---

## Free Deployment Options (Get a Live Link in 2 Minutes)

1. **Cloudflare Pages (Fastest, zero build step):** Upload this folder directly in the Cloudflare Pages dashboard or connect your GitHub repo (`Build command`: empty, `Output directory`: `/`).
2. **GitHub Pages:** Push to a public GitHub repository → `Settings` → `Pages` → Deploy from `main` branch (`/` root).
3. **Vercel / Netlify:** Drag-and-drop the folder or connect the repo with zero build command required.

---

## Adapting This Engine for Other Branches or Niches

Edit `src/config/fightingChoiceGurugram.js`:
* Swap `branches`, `disciplines`, `membershipPlans`, `trialFormOptions`, and `brand.whatsappDigits`.
* Zero layout code changes needed to spin up Noida/Delhi/Jaipur branches or adapt into a Dental Clinic / Interior Studio landing engine.
