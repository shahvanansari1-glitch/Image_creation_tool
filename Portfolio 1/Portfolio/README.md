# Riyaz Ali — Portfolio Website

Personal portfolio for a DevOps & Technical Support Engineer. Static HTML/CSS/JS site deployed on GitHub Pages.

**Live site:** `https://riyazali.github.io/<repo-name>/`

---

## Deploying to GitHub Pages

### Step 1 — Personalise the content

Before pushing, update these placeholders in the HTML files:

| File | What to update |
|------|---------------|
| All pages | Your real GitHub and LinkedIn profile URLs (search for `https://github.com` and `https://linkedin.com`) |
| `about.html`, `contact.html` | Real email address (replace `riyazali@email.com`) |
| `contact.html` | Real phone number (replace `+91 98765 43210`) |
| `contact.html` | Formspree form ID (see Step 2) |
| All `href="#"` links | Add your resume PDF or remove the links |

### Step 2 — Set up the contact form (Formspree)

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Click **New Form**, name it "Portfolio Contact".
3. Copy the **Form ID** (looks like `xyzabcde`).
4. In `contact.html`, replace `YOUR_FORM_ID` in the form's `action` attribute:
   ```html
   action="https://formspree.io/f/xyzabcde"
   ```
5. Verify your email address in Formspree so submissions reach your inbox.

### Step 3 — Create the GitHub repository

```bash
cd path/to/Portfolio

git init
git add .
git commit -m "Initial portfolio commit"

# Create a new repo on github.com (no README, no .gitignore)
git remote add origin https://github.com/riyazali/<repo-name>.git
git branch -M main
git push -u origin main
```

### Step 4 — Enable GitHub Pages

1. On GitHub, go to your repo → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` will trigger automatically on every push to `main`.
4. After the workflow completes (~30 seconds), your site is live at:
   `https://riyazali.github.io/<repo-name>/`

### Step 5 — Verify

- Open the live URL — check all 6 pages load.
- Submit the contact form — confirm you receive the email via Formspree.
- Visit a broken URL (e.g. `/foo`) — the custom 404 page should appear.
- Check the browser tab shows the `RA` favicon.

---

## Local development

```bash
python -m http.server 8000
# Open http://localhost:8000
```

---

## File structure

```
Portfolio/
├── index.html          Home
├── about.html          About me & certifications
├── skills.html         Skills & proficiency bars
├── experience.html     Work timeline & education
├── projects.html       Project cards
├── contact.html        Contact form (Formspree)
├── 404.html            Custom 404 page
├── favicon.svg         SVG monogram favicon
├── .nojekyll           Disables Jekyll on GitHub Pages
├── css/style.css       Design system & all styles
├── js/main.js          Navbar, animations, form handler
└── .github/
    └── workflows/
        └── deploy.yml  GitHub Actions CI/CD
```
