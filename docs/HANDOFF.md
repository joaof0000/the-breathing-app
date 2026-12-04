# Handoff: Breathwork (state as of December 2026)

Everything needed to keep working on this app. Read this first.

## Where everything lives

| Piece | Where | How it updates |
|---|---|---|
| Source code | this repo, branch `main` | — |
| Website | https://joaof0000.github.io/the-breathing-app/ (GitHub Pages) | automatic on every push to `main` (`.github/workflows/deploy.yml`) |
| Android app (APK) | https://github.com/joaof0000/the-breathing-app/releases/download/android-latest/Breathwork.apk | automatic on every push to `main` or `claude/**` (`.github/workflows/android.yml`) |
| AI coach backend | Cloudflare Worker `breathingapp` → https://breathingapp.joaoifilipe.workers.dev | manual: paste `worker/coach.js` in the Cloudflare dashboard, or `cd worker && npx wrangler deploy` |
| Claude API key | Cloudflare Worker secret `ANTHROPIC_API_KEY` (never in the repo) | Anthropic console → Cloudflare Worker settings |
| Coach address for the app | GitHub repo variable `VITE_COACH_URL` (Settings → Secrets and variables → Actions → Variables) | baked into the website and APK at build time |

Vercel and Replit are no longer used (removed). The Expo prototype and UI sandbox were removed; they are in git history.

## How the app is built

- `artifacts/breathwork`: React 18 + Vite + TypeScript, plain CSS. Languages EN/PT/ES:
  - `src/i18n/lang.ts`: original strings
  - `src/i18n/extra.ts`: every newer feature's strings (Portuguese and Spanish must have every key; TypeScript enforces it)
- The Android app is the same web build wrapped with Capacitor (`artifacts/breathwork/android`). Website and APK always come from the same commit. Phone-only parts: haptics, lock-screen notification with Stop (foreground service), daily reminder, back button, system bar colors (`src/lib/native.ts`).
- APK is signed with the fixed debug key in `android/app/debug.keystore` so updates install over older versions. Not suitable for Google Play as-is (needs a release key).
- Data lives on the device (localStorage). Backup/restore is in the app (JSON file).

## Key data files

- `src/data/techniques.ts`: technique list, phases, tutorial links
- `src/data/goals.ts`: goals and the techniques recommended for each
- `src/data/safety.ts`: level of every technique (gentle / intermediate / advanced). Advanced ones need a safety confirmation and sit in a closed section of the library.
- `src/data/techMeta.ts`: style, origin and research label of every technique (shown in the library)

## Research labels (shown in the library)

- "This practice has been studied": coherent, physiosigh, wimhof
- "The broader breathing pattern is studied": 478, box, nadi, ujjayi, kapalabhati, bhastrika, bhramari, hamsah, custom
- "Traditional practice; limited direct research": everything else

These were assigned as a judgment call, not from a formal review. Adjust in `src/data/techMeta.ts`.

## Still open

1. **Test on a real phone**: safe-area spacing, voice/tones/haptics switches, eyes-closed mode, back button (closes the library sheet first), screen-off audio and lock-screen Stop, daily reminder.
2. **Replace YouTube search links** with specific vetted videos or sources (`YT_LINKS` in `src/data/techniques.ts`, plus links in `BellyBreathingScreen.tsx` and `BreathScienceScreen.tsx`). Postponed on purpose.
3. **Review the research labels** above.
4. **Full visual restyle** of the remaining screens (only the home screen got the lighter card style).
5. Optional: remove the unused `artifacts/api-server` and `lib/*` packages (not used by the app).
6. Optional: move to a release-signed APK and Google Play.

## Accounts to tidy

- Delete the Cloudflare API token used for deployment (Cloudflare → My Profile → API Tokens) once you no longer need automated deploys.
- Anthropic console: keep a spending limit and auto-reload off. The coach uses `claude-haiku-5-5` by default (variable `COACH_MODEL` on the Worker to change).

## Commands

```bash
pnpm install
pnpm --filter @workspace/breathwork run dev     # local dev server
pnpm --filter @workspace/breathwork run build   # production build
pnpm run typecheck
```
