# Breathwork

A guided breathing app: 30+ techniques, voice cues, haptics, session tracking, weekly summary, backup/restore and an optional AI coach. Available in English, Português and Español.

- **Website:** https://joaof0000.github.io/the-breathing-app/ (installable: browser menu → *Install app* / *Add to Home screen*)
- **Android app (APK):** https://github.com/joaof0000/the-breathing-app/releases/download/android-latest/Breathwork.apk
  Download on your phone, open it, and allow "install unknown apps" when asked. Updates install over the old version.

## Project layout

```
artifacts/breathwork   the app (React 18 + Vite + TypeScript) and its Android wrapper (Capacitor, in android/)
api/coach.mjs          optional AI coach backend (Vercel serverless function)
.github/workflows      deploy.yml (website → GitHub Pages) · android.yml (APK → GitHub Releases)
```

## Commands

```bash
pnpm install
pnpm --filter @workspace/breathwork run dev       # dev server on :3000
pnpm --filter @workspace/breathwork run build     # production build → artifacts/breathwork/dist/public
pnpm run typecheck
```

Every push to `main` deploys the website and rebuilds the APK automatically.

## AI coach (optional)

The coach panel always gives on-device insights from your history (nothing leaves your phone). To enable the AI version:

1. Create a free Vercel project from this repo (it uses `vercel.json` and `api/coach.mjs`).
2. In Vercel, set `ANTHROPIC_API_KEY`. Set a spending limit on that key in the Anthropic console.
   Optional: `COACH_MODEL` (default `claude-opus-5-5`; `claude-haiku-5-5` is far cheaper), `COACH_ALLOWED_ORIGINS` (extra allowed sites, comma-separated).
3. In GitHub → Settings → Secrets and variables → Actions → *Variables*, add `VITE_COACH_URL` = `https://<your-project>.vercel.app/api/coach`.

What is sent: anonymous statistics (technique, minutes, mood, time of day) and your optional question. Never your name or notes. The API key stays on the server.

## Notes

- The Android build is debug-signed with a fixed key so updates install over previous versions. It is not for Google Play as-is.
- Removed the old Replit setup, the Expo mobile prototype and the UI sandbox; they remain in git history.
