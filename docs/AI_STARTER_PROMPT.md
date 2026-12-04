# Paste this into the new AI assistant (ChatGPT or any other)

I own a breathwork app called "Breathwork". All code is on GitHub: https://github.com/joaof0000/the-breathing-app (branch `main`). Please read `docs/HANDOFF.md` in the repo first; it explains where everything lives, how the website and the Android app are built and deployed, and what is still open.

What it is: a React + Vite + TypeScript app (pnpm monorepo, app in `artifacts/breathwork`) in English, Portuguese and Spanish. It is published as a website (GitHub Pages: https://joaof0000.github.io/the-breathing-app/) and as an Android APK (Capacitor wrapper of the same build, https://github.com/joaof0000/the-breathing-app/releases/download/android-latest/Breathwork.apk). Both rebuild automatically when `main` changes. The optional AI coach runs on a Cloudflare Worker (`worker/coach.js`) that calls the Claude API.

How I like to work:
- Short, direct answers. Give exact click paths and names, not vague directions.
- Act first, then tell me what you did. Keep the website and the Android app identical.
- Everything must be committed to GitHub (branch, pull request, squash-merge into `main`) so nothing lives only in a chat.
- Never invent statistics. Every health claim in the app needs a real source link. Do not add numbers you cannot source.
- Keep Portuguese and Spanish in step with English for every new piece of text (TypeScript enforces the keys in `src/i18n/extra.ts`).
- Visual style: warm dark gold, calm, animated line icons (no emoji), very subtle motion. Keep the interface simple; advanced techniques stay tucked away behind a safety confirmation.

Things you cannot do from a chat alone and need me for: testing on a real phone, GitHub repo settings (the `VITE_COACH_URL` variable, deleting branches), Cloudflare and Anthropic account settings.

First task: read `docs/HANDOFF.md`, confirm you understand the layout, then list the open items and ask me which to do first.
