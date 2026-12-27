# EU SOAR Academy — Black Edition (v2)

A new black-theme, installable Progressive Web App with AI-generated detailed lessons, lesson-aware tutoring, automatically unlocked advanced interviews, Sunday revision and career tracking.

## What is included
- 18-topic SOAR Developer roadmap from networking/Linux/Python/API basics through Cortex XSOAR, playbook engineering, AI in security automation and production practices.
- Every lesson is generated in detail by the AI backend. It includes explanations, examples, commands, command/flag interpretation, code, labs, common mistakes and SOAR context.
- AI tutor is aware of the selected lesson.
- Completing a lesson automatically requests 7 challenging scenario-based interview questions.
- Sunday revision collects all lessons completed since Monday and generates a cumulative assessment.
- Black UI, responsive navigation, dashboard, analytics, career checklist and local progress storage.
- PWA install support on Android.

## Run locally
1. Install Node.js 20+.
2. Open a terminal in `server/` and run `npm install`.
3. Set your API key as an environment variable. Never put it in `public/config.js`.
   - macOS/Linux: `export OPENAI_API_KEY="your-key"`
   - Windows PowerShell: `$env:OPENAI_API_KEY="your-key"`
4. Run `npm start`.
5. Open `http://localhost:3000`.

Optional: set `OPENAI_MODEL` to a model available to your API account. Default is `gpt-4.1-mini`.

## Deploy
- Deploy the Node backend as a web service (Render, Railway, Fly.io or your own server) using `server/` as its root directory. Build command: `npm install`; start command: `npm start`.
- Add `OPENAI_API_KEY` as a backend environment secret.
- Deploy the contents of `public/` to HTTPS static hosting (GitHub Pages or the same backend service).
- If frontend and backend are on different domains, edit `public/config.js` and set `apiBase` to the backend HTTPS base URL, then redeploy the frontend. Example: `window.SOAR_CONFIG = { apiBase: "https://your-backend.example.com" };`
- For simplest setup, serve the `public/` folder from the same backend origin. The server already does this.

## Install on Android
1. Open the HTTPS app URL in Chrome.
2. Use Chrome menu → **Install app** or **Add to Home screen**.
3. Launch it from the home screen.

This is an installable PWA, not a compiled APK. A signed APK requires an Android wrapper/build pipeline.

## Important behavior and limitations
- AI lesson generation, tutoring, interviews and revision require the backend to be deployed and `OPENAI_API_KEY` configured. The key stays on the server.
- Lesson completion, quiz results, streak and career checklist are saved in this browser's local storage. They do not yet sync across devices or browsers.
- Enable the 18:30 reminder from the sidebar. Browser notification permission is required. It triggers while the app is open; closed-app delivery is not guaranteed without a push service.
- The 18:30 browser reminder requires notification permission and the app to remain open. Closed-app delivery is not guaranteed without a push service.
- Sunday revision uses the topics completed from Monday through Sunday in the user's local browser week.
- AI-generated content should be checked and treated as study support, not as a substitute for official product documentation or supervised production change control.
