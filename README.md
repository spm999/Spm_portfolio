# Surya Prakash Maurya — Multi-Page Portfolio

Live site: **https://spm999.github.io/Spm_portfolio/**

A zero-dependency multi-page static portfolio showcasing **Games Development**, **Web + AI Engineering**, and **Apps & Emerging Technology**, with dynamic **users**, **revenue**, and **performance** ledgers driven from a single file (`data.js`).

---

## Pages

| Page | Purpose |
| :--- | :--- |
| `index.html` | Editorial Home, dynamic impact rollup, 4 featured projects, disciplines accordion, and interactive lab preview |
| `work.html` | Full directory of **8 projects** with discipline filters and sorting (`Featured`, `Most Users`, `Highest Revenue`, `Newest`) |
| `project.html?id=...` | Dedicated monograph case study page with full **Impact Ledger** (users, revenue, scale, rating), architecture, outcomes, and prev/next navigation |
| `about.html` | Philosophy, 4-stage process, full disciplines stack accordion, and collaboration models |
| `lab.html` | Expanded **Solar Vector Field** interactive canvas (mode selector + speed/density sliders) & R&D experiments log |
| `contact.html` | Scope selector chips, direct links (`github.com/spm999`), validated brief form, and engagement options |

---

## Updating Projects, Users & Revenue

Open **`data.js`** — it is the single source of truth for the entire site:

- `window.SPM_DATA.site`: Update `email`, `linkedinUrl`, `linkedinHandle`, and `availability`.
- `window.SPM_DATA.projects`: Edit `usersDisplay`, `usersNum`, `revenueDisplay`, `revenueNum`, `scaleDisplay`, `ratingDisplay`, `liveUrl`, `repoUrl`, and case study text. The combined totals strip on `index.html` and `work.html` recalculates automatically!
- *(Note: Currently populated with sample placeholder metrics clearly marked with `*` for layout preview — swap in your verified numbers anytime.)*

---

## Free Automatic Deployment

Every commit pushed to `main` automatically deploys to **https://spm999.github.io/Spm_portfolio/** via `.github/workflows/deploy.yml`.

For free contact form email delivery, register a free endpoint at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) and send the `FormData` inside the submit handler in `site.js`.
