# Nitin & Priya — Wedding Invitation

A responsive, static wedding invitation website built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The generated website is in `dist/`.

## Add wedding music

Place a properly licensed instrumental MP3 at:

`public/audio/shehnai-instrumental.mp3`

Guests must tap the music control before playback; browsers generally block autoplay with sound.

## Deploy to Netlify

1. Create a GitHub repository and push this project.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect the GitHub repository.
4. Build command: `npm run build`.
5. Publish directory: `dist`.
6. Deploy. The included `netlify.toml` contains the same build settings.

## Update details later

Event dates, venue names, times and map links are centralized in `src/data/weddingDetails.ts`.

## WhatsApp / social preview

The initial Open Graph metadata points to `/images/whatsapp-preview.jpg`. After the site has its final public Netlify URL, test the link in WhatsApp. Social crawlers may cache previews; use the final absolute image URL in `index.html` if the preview does not resolve from the relative path. For best reliability, replace `/images/whatsapp-preview.jpg` in the metadata with the absolute deployed URL, for example `https://YOUR-SITE.netlify.app/images/whatsapp-preview.jpg`.

## Notes

- The Mehandi & Haldi venue currently has no map URL because one was not provided.
- Sangeet and Reception are both set to 5 March 2027.
- Countdown targets the wedding ceremony on 4 March 2027 at 9:00 PM India time.
- This is a frontend-only static site; no database or backend is used.


## Languages

The invitation defaults to Hindi. Guests can switch between Hindi and English using the language selector at the top-left of the page. Event details, venue labels, countdown labels, sharing text, and invitation copy are translated in the interface. Names and venue proper nouns are shown in the appropriate script for the selected language.


## Background music

The invitation attempts to start the Shehnai instrumental automatically and retries playback when the guest opens the invitation. The player control has been removed from the UI. Add a licensed MP3 file at `public/audio/shehnai-instrumental.mp3` for the music to be heard. Modern browsers can block audible autoplay until a guest interacts with the page; opening the invitation provides that interaction and starts playback where the browser permits it.


## Shehnai music

Place the audio file at `public/audio/shehnai-instrumental.mp3`. The invitation attempts to play it by default. Guests can use the floating Shehnai control at the top-right to mute/pause or resume playback. Browsers may block automatic sound until the guest interacts with the page; opening the invitation attempts playback again.
