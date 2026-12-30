# I Fall Suddenly

**[Visit the live website](https://rengincelik.github.io/ifallsuddenly/)**

*Can't sleep at night. Can't stay awake by day.*  
*Sleep isn't always as simple as it seems.*

I Fall Suddenly is a bilingual (English and Turkish) awareness project about narcolepsy. It aims to make the condition and its symptoms easier to understand through accessible information and interactive screening tools.

Technically, it is a static front end in plain JavaScript (no framework, no build step) backed by a small serverless API on Cloudflare Workers and D1.

The website includes:

- **Narcolepsy screening:** A preliminary screening based on the Swiss Narcolepsy Scale (SNS).
- **Daytime sleepiness assessment:** The Epworth Sleepiness Scale (ESS).
- **Symptom guide:** Explanations of common narcolepsy symptoms.
- **Beyond sleep:** A tappable diagram of what orexin does elsewhere in the body.
- **Feedback:** One-tap reactions and a short message form, private or shareable on the site.
- **Resources:** Further information and useful references.
- **Bilingual interface:** English and Turkish support.
- **Light and dark themes:** A theme option for comfortable reading.
- **Responsive design:** Layouts adapted for desktop and mobile devices.

> This website is for educational and awareness purposes only. Screening results are not a diagnosis and should not replace professional medical advice.

## How it's built

**Stack:** HTML, CSS, vanilla JavaScript (ES modules) · Cloudflare Workers + D1 (SQLite) · GitHub Pages. No frontend framework, package manager or build step.

- **Testable core** — scoring and classification live in `js/scoring.js`, which has no DOM access, and are covered by unit tests:
  ```sh
  node --test js/scoring.test.js
  ```
- **Data-driven questionnaires** — each test's scoring rules (weights, thresholds or bands) are defined in `js/config.js`. Adding a test means a config entry, its translations and one ID in the worker's allow-list; no new UI code.
- **Own i18n engine** — `js/i18n.js` translates the page; each language is a separate module loaded with dynamic `import()`. English always loads as the fallback for missing keys; other languages load only when selected.
- **Serverless counter API** (`worker/`) — a Cloudflare Worker with a D1 database counts page views, completed tests and reactions, and stores public messages:
  - `GET /tally`, `POST /tally/view`, `POST /tally/test/<id>`, `POST /tally/reaction/<id>`
  - `GET /messages`, `POST /messages`; messages appear only after approval on a password-protected `/admin` page
  - origin allow-list (CORS), JSON content-type check, per-IP rate limit on writes (30 requests/minute)
  - atomic upserts (`INSERT … ON CONFLICT DO UPDATE`)
- **Privacy by design** — answers and scores stay in the browser's memory and are never sent anywhere. The API stores anonymous counters and, if a visitor chooses to share one publicly, their message and nickname. The message form also sends an e-mail through Web3Forms; private messages go only there.
- **Light/dark themes and responsive layout** in plain CSS.

To run locally, serve the folder with a static server (ES modules do not load from `file://`):

```sh
python3 -m http.server 8000     # then open http://localhost:8000
```

The deeper design notes (module graph, start-up order, worker setup) are in [`ARCHITECTURE.md`](ARCHITECTURE.md) and [`worker/README.md`](worker/README.md), currently in Turkish.


## Project structure

```text
.
├── index.html
├── css/
├── js/
│   └── locales/
├── assets/
└── worker/
```

## ESS Licensing

The Epworth Sleepiness Scale (ESS) is used under a **Non-Commercial Educational License**.

- **Copyright:** © Murray Johns 1990–1997.
- **License:** Non-Commercial Educational License.
- **Agreement ID:** 154560 (ePROVIDE™).
- **Distributed by:** Mapi Research Trust, Lyon, France.
- **License information:** [ePROVIDE™](https://eprovide.mapi-trust.org).

This license applies to the use of the ESS questionnaire and does not represent the license for the entire I Fall Suddenly project.

## Disclaimer

I Fall Suddenly is an independent educational and awareness project. It does not provide medical diagnoses, treatment recommendations, or emergency services.

## Contributing

Suggestions, corrections, and contributions that help improve the accuracy and accessibility of the information are welcome.