# Jai Yadav, developer portfolio

React + Vite + Tailwind CSS v4. Static site, no backend.

## Run, build, deploy
    npm install
    npm run dev       # local dev server
    npm run build     # production build into dist/
    npm run preview   # preview the production build

Deploy: push to GitHub, then import the repo on Vercel (or Netlify). Defaults work: build command
`npm run build`, output directory `dist`. Needs Node 18 or newer.

## Where to edit
- Links, email, resume path: `src/config/site.js`
- Projects (text, links, screenshots): `src/data/projects.js`
- Skills: `src/data/skills.js`
- Colors and fonts: the `@theme` block in `src/index.css`

## To-do before publishing
1. Add your resume as `public/resume.pdf` (the Download Resume buttons link to it).
2. Replace the chat app GitHub URL in `src/data/projects.js` (search for REPLACE-WITH-CHAT-APP-REPO).
3. Add screenshots to `public/screenshots/` and set each `src` in `src/data/projects.js`.
