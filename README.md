# Personal Portfolio Website — Asfandyar Khan

A clean, responsive personal portfolio website built with **HTML5**, **CSS3**, and minimal **vanilla JavaScript** (no frameworks or external libraries). Designed with a black, white, and gold color scheme and structured for direct deployment on **GitHub Pages**.

## Project Structure

```text
personal-portfolio/
├── index.html          # Semantic HTML5 markup for all portfolio sections
├── style.css           # Responsive CSS3 styling (black, white, and gold theme)
├── script.js           # Minimal JS for mobile menu toggle and Back to Top button
├── README.md           # Project documentation and GitHub Pages guide
└── assets/
    ├── profile.jpg     # Local profile image placeholder (replace with your photo)
    └── other-images/   # Folder for optional local project or certificate images
```

## Website Sections

1. **Introduction / About Me (`#about`)** — Profile summary, university affiliation, and profile image placeholder.
2. **Educational Background (`#education`)** — Current university details (IST / NUST, Islamabad) plus editable placeholders for degree, department, semester, previous college, and school.
3. **Skills and Interests (`#skills`)** — Editable technical skills and areas of interest.
4. **Projects and Coursework (`#projects`)** — Semester coursework and lab practical cards with editable descriptions and status badges.
5. **Workshops Attended (`#workshops`)** — Editable workshop cards (title, organizer, date, and description).
6. **Contact Information (`#contact`)** — Editable placeholders for email, phone number, GitHub profile, and LinkedIn profile.

## Customizing Your Details

Before publishing, open `index.html` and replace the bracketed placeholders (`[...]`) with your own information:

- **Profile Photo:** Replace `assets/profile.jpg` with your own square portrait image (keep the same filename or update the `src` attribute in `index.html`).
- **Education:** Fill in your degree/program, department, current semester, previous college, and school.
- **Projects:** Review each project's status badge (`Completed` vs. `In Progress`) and refine descriptions if needed.
- **Workshops:** Add workshops you have attended, or remove unused slot cards.
- **Contact Links:** Update your email address, phone number, GitHub URL, and LinkedIn URL. For GitHub and LinkedIn, replace `href="#contact"` with your full `https://...` profile link.

## Deploying on GitHub Pages

1. Create a new public repository on GitHub (for example, `personal-portfolio` or `<your-username>.github.io`).
2. Upload the contents of the `personal-portfolio/` folder so that `index.html` sits at the root of the repository.
3. In your GitHub repository, open **Settings** &rarr; **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait 1–2 minutes and open the published URL shown at the top of the **Pages** settings page.
