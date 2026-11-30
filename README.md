# Shardul Desai — Personal Portfolio

A clean, responsive, React-based personal portfolio website built with React 18, HTM, Framer Motion, and modern CSS custom properties (with automatic light/dark theme support).

## Repository Structure

```text
shardul-portfolio/
├── index.html          # Main HTML entry point & CDN dependencies
├── css/
│   └── styles.css      # Responsive layout, theme variables & component styles
├── src/
│   ├── data.js         # Portfolio content (skills, projects, timeline, links)
│   └── App.js          # React components, motion animations & UI rendering
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation & GitHub Pages setup guide
```

## Features

- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports with a collapsible mobile navigation drawer.
- **Automatic Light & Dark Mode:** Uses CSS custom properties and `prefers-color-scheme` to match system theme preferences.
- **Smooth Animations:** Scroll-triggered reveal animations and subtle hover micro-interactions powered by Framer Motion.
- **Zero-Build Static Architecture:** Runs directly on any static host (including **GitHub Pages**) without requiring a complex bundler step.

## How to Publish on GitHub & GitHub Pages

1. **Create a New Repository on GitHub:**
   - Go to [github.com/new](https://github.com/new) and create a public repository (e.g., `portfolio` or `shardul-desai.github.io`).
2. **Push the Files to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment**, select **Deploy from a branch**.
   - Choose the `main` branch and `/ (root)` folder, then click **Save**.
   - Your site will go live at `https://<your-username>.github.io/<your-repo-name>/`.

## Customization

Edit `src/data.js` to update your GitHub, LinkedIn, email address, project links, or skills without touching the layout or component logic.
