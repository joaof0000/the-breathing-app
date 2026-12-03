# Breathwork

A guided breathing app: 30+ techniques, voice cues, haptics, session tracking, weekly summary, backup/restore and an optional AI coach. Available in English, Português and Español.

- **Website:** https://joaof0000.github.io/the-breathing-app/ (installable: browser menu → *Install app* / *Add to Home screen*)
- **Android app (APK):** https://github.com/joaof0000/the-breathing-app/releases/download/android-latest/Breathwork.apk
  Download on your phone, open it, and allow "install unknown apps" when asked. Updates install over the old version.

## Project layout

```
artifacts/breathwork   the app (React 18 + Vite + TypeScript) and its Android wrapper (Capacitor, in android/)
worker/coach.js        optional AI coach backend (Cloudflare Worker)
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

The coach panel always gives on-device insights from your history (nothing leaves your phone). To enable the AI version, deploy the small Cloudflare Worker in `worker/`:

1. Cloudflare dashboard → **Workers & Pages → Create → Worker**, name it `breathwork-coach`, deploy, then **Edit code** and paste the contents of `worker/coach.js`. (Or from a terminal: `cd worker && npx wrangler deploy`.)
2. Worker → **Settings → Variables and Secrets** → add a **secret** `ANTHROPIC_API_KEY` (your key from console.anthropic.com).
   Optional variables: `COACH_MODEL` (default `claude-haiku-5-5`, cheap; `claude-opus-5-5` is the most capable but ~40x the cost), `COACH_ALLOWED_ORIGINS` (extra allowed sites, comma-separated).
3. GitHub → Settings → Secrets and variables → Actions → **Variables** → add `VITE_COACH_URL` = your Worker URL (like `https://breathwork-coach.<you>.workers.dev`). Re-run the deploy so the site and APK pick it up.

Billing: the API is separate from any claude.ai plan. Add a small prepaid credit in the Anthropic console, turn off auto-reload and set a spending limit.

What is sent: anonymous statistics (technique, minutes, mood, time of day) and your optional question. Never your name or notes. The key stays in the Worker.

## Notes

- The Android build is debug-signed with a fixed key so updates install over previous versions. It is not for Google Play as-is.
- Removed the old Replit setup, the Expo mobile prototype and the UI sandbox; they remain in git history.
