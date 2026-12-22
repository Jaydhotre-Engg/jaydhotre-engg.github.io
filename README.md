# Jay Prabhakar Dhotre — Portfolio Website

A zero-build, static portfolio web application built for free hosting on GitHub Pages (`https://jaydhotre-engg.github.io`). Inspired by playful editorial web design with dark/light mode, a Web Audio mini synth pad (`Q W E R`), name pronunciation button, lab rig toggle, debug cat widget, JLPT N5 flashcards, BibTeX citation copy, printable monochrome CV modal, and a live GitHub repository feed pulling from `https://api.github.com/users/Jaydhotre-Engg/repos`.

## Files Included

```
├── index.html                   # Main portfolio page
├── styles.css                   # Light/dark theme tokens, layout & responsive styles
├── app.js                       # Interactive widgets, filters, modals & live GitHub API loader
├── 404.html                     # Self-contained 404 fallback page
├── favicon.svg                  # Pure-vector JD monogram icon
├── robots.txt                   # Search engine crawl rules
├── .nojekyll                    # Serves static files directly without Jekyll processing
└── assets/
    └── hero-illustration.svg    # Pure-vector workstation illustration
```

## Deploy for Free on GitHub Pages

### Option A — Upload via GitHub Website (No CLI needed)
1. Sign in to GitHub (`https://github.com/Jaydhotre-Engg`) and click **+** (upper-right corner) → **New repository**.
2. Name the repository exactly in **lowercase**: **`jaydhotre-engg.github.io`**  
   *(GitHub Docs requires lowercase letters for `username.github.io` user sites when your username contains uppercase letters.)*
3. Set visibility to **Public** (free GitHub Pages hosting is available for public repositories on GitHub Free) and click **Create repository**.
4. Click **Add file → Upload files**, then drag and drop **all files and the `assets` folder** from inside this ZIP (not the outer wrapper folder itself). Make sure `index.html` is at the top level of the repository.
5. Click **Commit changes**.
6. Under your repository name, click **Settings** → **Pages** (in the "Code, planning, and automation" sidebar section).
7. Under **Build and deployment**:
   - **Source**: **Deploy from a branch**
   - **Branch**: **`main`**, folder **`/ (root)`** → **Save**.
8. Wait a few minutes (GitHub notes changes can take up to 10 minutes to publish), then visit **`https://jaydhotre-engg.github.io`**.

### Option B — Deploy via Git CLI
```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/Jaydhotre-Engg/jaydhotre-engg.github.io.git
git push -u origin main
```

## Quick Customization Checklist
- **Hide your phone number publicly:** Open `app.js` and change `showPhone: true` to `showPhone: false`.
- **Add specific repo URLs:** Inside `PROJECTS` in `app.js`, replace `repoUrl: CONFIG.github` with individual repository links.
- **Update BibTeX volume / issue / DOI:** Edit the `BIBTEX` constant in `app.js` once final indexing details are assigned.
- **Attach a PDF CV:** Place `Jay_Dhotre_CV.pdf` inside `assets/` and link a button to `./assets/Jay_Dhotre_CV.pdf`.
- **Project-site hosting note:** If you ever host this in a sub-repo instead of `jaydhotre-engg.github.io`, change the `href="/"` link inside `404.html` to `./`.
