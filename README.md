# JARVIS 2.0 — Android-friendly PWA

This package replaces the old dashboard with a responsive blue holographic JARVIS-style interface inspired by the reference screenshot/video.

## Included
- `index.html`, `style.css`, `app.js`: dashboard and chat interface
- `manifest.webmanifest`, `sw.js`, `icons/`: installable Progressive Web App files
- `worker/`: example secure Cloudflare Worker backend

## Publish the website on GitHub Pages
1. Open the `JARVIS-Mobile` repository.
2. Upload the contents of this folder to the repository root (not the outer ZIP and not the outer folder).
3. Replace existing files when asked.
4. Commit the changes.
5. Wait for the Pages workflow to finish, then use Settings → Pages → Visit site.
6. In Chrome, open the site menu and choose Install app (or Add to Home screen).

## Important: AI connection
The dashboard itself is a front end. It does not magically contain ChatGPT-level intelligence. To enable actual AI answers, a trusted adult should deploy the example backend in `worker/` and configure its API key as a server-side secret. Never put an API key in `app.js`, `index.html`, GitHub Pages, or a public repository.

After the backend is deployed, open JARVIS → ⚙ Settings and paste the backend `/chat` URL into “Secure AI backend URL”. The expected request is `POST { "message": "..." }` and response is `{ "reply": "..." }`.

Voice input uses browser speech recognition where supported; spoken replies use the browser's speech synthesis. Browser/device support varies.

## Backend deployment
See `worker/README.md` and `worker/index.js`. A backend host account and AI API access may require an adult's help and may have usage costs. Do not share credentials in chat.
