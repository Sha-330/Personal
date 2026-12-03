# Ajmal Shan. P — Proof Sheet

A responsive photography-inspired portfolio built with React 18, Vite, Tailwind CSS 3, Framer Motion and Lucide. Images and the heading font are served locally.

## Run locally

Use Node.js 22 LTS with npm. Extract the ZIP, open the directory that contains package.json, and run:

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To make and inspect the deployable site:

```sh
npm run build
npm run preview
```

Vite writes the static site to `dist/`. Use `npm ci` when you want the exact versions in the included lockfile.

## Deploy to Vercel

From the same directory, run:

```sh
npx vercel@latest login
npx vercel@latest --prod
```

Accept the detected Vite settings. For Git-based deployment, commit the extracted files at the root of your GitHub repository, import that repository in Vercel and select Deploy. Vite uses `npm run build` and `dist/`. No environment variables are required. The included vercel.json handles SPA rewrites.

## Edit your portfolio

Keep personal content in `src/data/portfolio.js`. Edit that file to update your bio, rotating roles, skills, education, awards, career entries, projects, social links and contact address. Each project has an image, a description, technologies, a repository URL and an optional demo URL.

- The film strip uses the images in `profile.portraits`. Add a photo under `public/images/portraits/` and add its public-relative path to the array. The strip repeats two identical groups for a seamless loop. The pause button pauses the film and role animation. With reduced motion enabled, the strip starts paused. Press Play on the strip to animate the photos. The role text stays still.
- The contact form opens an addressed draft by default. The visitor sends it using their email app. To enable direct delivery, create a Formspree form, verify your destination email, and set `profile.formEndpoint` to the assigned URL, for example `https://formspree.io/f/YOUR_FORM_ID`. This public endpoint needs no secret. Test delivery in your inbox after connecting it.
- The original ZIP has no résumé. To enable Download résumé, put the PDF in `public/` and set `profile.resume` to its filename.
- The nine repeated demo URLs from the original project remain in `originalDemo`. Enter each confirmed project-specific address in `demo` to display a Live demo button. All eleven repository links are available.
- Update `profile.siteUrl` if the production domain changes. Keep its trailing slash. SEO and social cards are generated from the data file during the build.
- Asset paths are relative to the Vite base. For GitHub Pages, set `base` in vite.config.js to `'/YOUR_REPOSITORY/'`, set `siteUrl` to the deployed Pages URL, build, and publish the contents of `dist/` using a Pages workflow.

## Film soundtrack

The reel includes an original 12.5-second ambient instrumental. Sound starts after a visitor chooses **Play** or **Sound on**. Pausing the reel pauses the track, and resuming continues it. **Mute** leaves the reel moving.

Replace `public/audio/soundtrack.wav` with your own WAV to keep the same filename. For an MP3 or another browser-supported recording, put the file under `public/audio/` and change `profile.soundtrack` in `src/data/portfolio.js` to its path, for example `audio/my-song.mp3`. An empty string disables the soundtrack and hides its control. Rebuild and redeploy after changing the music on a published site.

## Loadingscreen

Opening the home page reveals a Himalayan sunrise through a widening aperture. The white intro lasts 2.5 seconds and its line tracks the animation. Skip or Escape opens the portfolio immediately. With reduced motion, select Play aperture to enable the reveal in this browser. You can also open the home URL with ?aperture=on to enable it or ?aperture=auto to follow system preferences again. Direct links to portfolio sections bypass the intro. Replace public/images/Loadingscreen.webp to change the landscape.
