# Amar Gurung Portfolio

A personal portfolio website built with **React**, **TypeScript**, and **Vite**.

The site uses a dark visual system with white text, faded grey supporting text, and `#EE9028` as the accent color.

## Requirements

Install these tools before running the project:

- Node.js 18.17 or newer
- npm 9 or newer
- Git, optional but recommended

Check your installed versions:

```bash
node --version
npm --version
```

## Getting started

### 1. Open the project directory

```bash
cd /home/amar/portfolio
```

If you downloaded or cloned the project somewhere else, use that directory instead.

### 2. Install dependencies

```bash
npm install
```

This installs React, React DOM, React Router, Vite, TypeScript, and the required type definitions.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The development server automatically refreshes the page when you edit a file.

To use a different port:

```bash
npm run dev -- --port 3001
```

Then open [http://localhost:3001](http://localhost:3001).

## Available commands

### Development

```bash
npm run dev
```

Starts the local Vite development server.

### Production build

```bash
npm run build
```

Compiles the application, checks TypeScript, generates static pages where possible, and reports build errors.

### Production server

First create a production build:

```bash
npm run build
```

Then start it:

```bash
npm run start
```

The production preview runs at the local URL shown in your terminal, usually [http://localhost:4173](http://localhost:4173).

### Linting

```bash
npm run lint
```

This command is reserved for linting configuration if ESLint is added to the project later.

## Application routes

| Route | Purpose |
| --- | --- |
| `/` | Home page with hero section, highlights, experience, skills, and education |
| `/about` | Personal About page |
| `/contact` | Contact page with email, LinkedIn, and GitHub links |
| `/resume` | Resume placeholder page |
| `/devops` | DevOps category placeholder |
| `/cli` | CLI category placeholder |
| `/cloud` | Cloud category placeholder |
| `/dev` | Development category placeholder |
| `/blogs` | Blog category placeholder |

## Project structure

```text
portfolio/
├── src/
│   ├── globals.css          # Global styles and animations
│   ├── main.tsx             # React entry point
│   ├── App.tsx              # Route configuration
│   ├── components/
│   │   └── site.tsx         # Shared navigation and UI components
│   └── pages/
│       ├── Home.tsx
│       ├── About.tsx
│       ├── Contact.tsx
│       ├── Resume.tsx
│       └── Category.tsx
├── vite.config.ts           # Vite configuration
├── index.html               # HTML entry document
├── package.json             # Scripts and dependencies
├── tsconfig.json            # TypeScript configuration
└── README.md               # Project documentation
```

## Where to update content

### Name, role, and Home intro

Open [src/App.tsx](./src/App.tsx).

Update the hero name, role, command, and intro text there.

The shared intro and About content are stored in [src/components/site.tsx](./src/components/site.tsx).

### About content

Open [src/components/site.tsx](./src/components/site.tsx) and edit the exported `about` value.

The About page renders that content from the `About` component in [src/App.tsx](./src/App.tsx).

### Social links

Open [src/components/site.tsx](./src/components/site.tsx) and update the links inside `Socials()`:

- LinkedIn
- Email
- GitHub

### Resume PDF

Open [src/App.tsx](./src/App.tsx).

When the PDF is ready, replace the placeholder with a normal link:

```tsx
<a href="/resume.pdf" target="_blank" rel="noreferrer">
  view resume
</a>
```

Place the PDF inside the `public/` directory:

```text
public/resume.pdf
```

### Experience

The TEDxSNPSU experience card is currently in [src/App.tsx](./src/App.tsx). Replace the placeholder dates and description when the details are ready.

### Skills

The skill groups are defined in the `Skills()` component inside [src/components/site.tsx](./src/components/site.tsx).

Add or remove items from the group arrays there.

### Highlights

The Home page currently uses placeholder cards. The carousel logic is in [src/App.tsx](./src/App.tsx).

To replace a placeholder card with a real project, update the text inside the `.highlight-card` elements and optionally wrap the card in an external link.

## Styling and animations

All shared styling is in [src/globals.css](./src/globals.css).

The main color variables are at the top of the file:

```css
:root {
  --black: #090909;
  --white: #f5f3f0;
  --muted: #858581;
  --orange: #EE9028;
}
```

Animations currently include:

- Staggered navigation and content entrance
- Blur-in heading animation
- Spring avatar reveal
- Falling stars
- Bottom navigation slide-up
- Avatar hover transition and blush overlay
- Cloud animation triggered by clicking the cloud icon
- Auto-sliding Highlights carousel with arrow controls
- Expandable experience details

To reduce motion for users who prefer it, add a reduced-motion rule to `src/globals.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Adding image assets

Place local images in the `public/` directory. For example:

```text
public/avatar.png
public/avatar-blush.png
public/university-logo.png
```

Reference them from React with paths beginning with `/`:

```tsx
<img src="/avatar.png" alt="Amar Gurung" />
```

Vite serves files in `public/` from the site root, so `/images/avatar.png` maps to `public/images/avatar.png`.

## Troubleshooting

### Port 3000 is already in use

Run the app on another port:

```bash
npm run dev -- --port 3001
```

### Changes are not appearing

Stop the development server with `Ctrl+C`, then restart it:

```bash
npm run dev
```

If the issue continues, remove the generated Vite cache and restart:

```bash
rm -rf node_modules/.vite
npm run dev
```

Only remove `node_modules/.vite`; do not remove source files.

### Dependency problems

Reinstall dependencies:

```bash
rm -rf node_modules
npm install
```

### TypeScript or build errors

Run the production build to see the complete error output:

```bash
npm run build
```

The build must pass before deploying.

## Deployment

The app can be deployed to Vercel, Netlify, GitHub Pages, or any static hosting provider:

1. Push the project to GitHub.
2. Open your hosting provider.
3. Import the GitHub repository.
4. Choose **Vite** if a framework preset is required.
5. Use `npm run build` as the build command.
6. Use `dist` as the output directory.
7. Deploy.

No environment variables are currently required.

## Notes

- The project is TypeScript-only; no JavaScript source files are used.
- The project uses React + Vite; Next.js is not required.
- The category pages intentionally show placeholders until real projects and blog posts are available.
- The resume link is intentionally left as a placeholder until the PDF is provided.
- The site is designed to be responsive for desktop and mobile screens.
