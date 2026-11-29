# Maher Mohamad: portfolio

My personal site: who I am, where I have worked, and what I have built.

It is built with Gatsby and styled-components, and the design is based on
[Brittany Chiang's v4](https://github.com/bchiang7/v4) (MIT licence, see `LICENSE`).
Thank you, Brittany, for open-sourcing it.

## What I changed

- All content: text, jobs, projects, photo, CV, logo and share image.
- Six colour versions with a picker in the top bar (red is the main one). The choice is
  remembered in the browser. Colours live in `src/styles/variables.js`; the list shown in
  the picker lives in `src/config.js`.
- Open-source fonts (Inter and Fira Code) instead of the original commercial ones.
- Photos and screenshots keep their natural colours.
- Removed the blog, analytics, and the service worker.

## Where things are

| What | Where |
|---|---|
| Hero, about, contact text | `src/components/sections/` |
| Jobs (experience tabs) | `content/jobs/<Company>/index.md` |
| Featured projects (with screenshot) | `content/featured/<Project>/` |
| Other project cards | `content/projects/*.md` |
| Email, social links, colour list | `src/config.js` |
| CV behind the Resume button | `static/resume.pdf` |

## Running it

The template is from 2021, so it needs **Node 18** (not newer) and one extra setting:

```bash
npm install --legacy-peer-deps
export NODE_OPTIONS=--openssl-legacy-provider   # PowerShell: $env:NODE_OPTIONS="--openssl-legacy-provider"
npm run build      # writes the site to ./public
npm run preview    # serves ./public at http://localhost:9000
```

`npm run deploy` publishes `./public` to the `gh-pages` branch, which GitHub Pages serves at
https://maher292.github.io/.

`npm run develop` starts the live-reload server instead. After changing the main colour in
`src/config.js`, run `npm run brand` to regenerate the logo and the share image.
