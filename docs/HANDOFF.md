# Handoff: Breathwork (state as of 4 December 2026)

Everything needed to keep working on this app. Read this first. A ready-to-paste briefing for a new AI assistant is in `docs/AI_STARTER_PROMPT.md`.

## Where everything lives

| Piece | Where | How it updates |
|---|---|---|
| Source code | this repo, branch `main` | everything is on GitHub |
| Website | https://joaof0000.github.io/the-breathing-app/ (GitHub Pages) | automatic on every push to `main` (`.github/workflows/deploy.yml`, separate build and deploy jobs) |
| Android app (APK) | https://github.com/joaof0000/the-breathing-app/releases/download/android-latest/Breathwork.apk | automatic on every push to `main` or `claude/**` (`.github/workflows/android.yml`) |
| AI coach backend | Cloudflare Worker `breathingapp` → https://breathingapp.joaoifilipe.workers.dev (account id 97d5fb743deb31987db9872c48834835) | manual: paste `worker/coach.js` in the Cloudflare dashboard, or `cd worker && npx wrangler deploy` |
| Claude API key | Cloudflare Worker secret `ANTHROPIC_API_KEY` (never in the repo) | Anthropic console, set on the Worker |
| Coach address for the app | GitHub repo variable `VITE_COACH_URL` (Settings → Secrets and variables → Actions → Variables) | baked into website and APK at build time |

Vercel and Replit are no longer used (removed).

## How the app is built

- `artifacts/breathwork`: React 18 + Vite + TypeScript, plain CSS, pnpm monorepo. Languages EN/PT/ES:
  - `src/i18n/lang.ts`: original strings (technique explanations are in `info`)
  - `src/i18n/extra.ts`: newer feature strings. Portuguese and Spanish must have every key (TypeScript enforces it)
  - `src/i18n/libDesc.ts`: library category descriptions; `src/i18n/pageText.ts`: Coach / Reminders pages
- Android = the same web build wrapped with Capacitor (`artifacts/breathwork/android`). Website and APK always come from the same commit. Phone-only parts: haptics, lock-screen notification with Stop, back button, system bar colors (`src/lib/native.ts`).
- APK uses the fixed debug key in `android/app/debug.keystore` so updates install over old versions. Not suitable for Google Play as-is.
- All user data is on the device (localStorage). Backup/restore is a JSON file (Reminders & backup page).

## Screens and where they are in the code

- Welcome (name + optional goal): `WelcomeScreen.tsx`
- Home: `GoalScreen.tsx` (Continue/Today, 4 quick goals, more goals, search, library button, links to Coach and Reminders & backup at the bottom)
- Technique library (search, goal/level/style filters with explanations, full technique explanation per card via `InfoDrawer`): `TechniqueLibrary.tsx`
- Session: `SessionScreen.tsx` (+ `BreathRing.tsx`). Sound & feel switches: Voice, Ambient / tones, Haptics, Eyes-closed, High contrast. Coach, tracker, history and quick reference are at the bottom.
- Coach page: `CoachPage.tsx` (same `CoachPanel` also sits at the bottom of the session screen)
- Reminders & backup page: `SettingsPage.tsx` (`CalendarReminder.tsx` makes a Google Calendar link and an .ics file for a daily event; `BackupPanel.tsx`)
- Science page: `BreathScienceScreen.tsx` (every claim has a source link)
- Navigation is a `page` state in `App.tsx`; Android back button handling is also there.

## Visual system

- Animated line icons, no emoji: goals in `GoalIcon.tsx`, techniques in `TechIcon.tsx`, styles in `GoalIcon.css`. Background-sound and quick-reference icons reuse them.
- Flower of light behind every screen (`SacredGeometry.tsx/.css`, `src/lib/glow.ts`): very slow faint swell; follows the breath during a session; gets brighter with practice (streak, days in the last 7, minutes in the last 3 days, session length). Tune the numbers in `glow.ts` and the CSS variables.
- Breathing circle: `BreathRing.tsx/.css`, see-through orb sized by `--breath`.

## Key data files

- `src/data/techniques.ts`: technique list, phases, tutorial links (`YT_LINKS`), quick reference table
- `src/data/goals.ts`: goals and recommended techniques
- `src/data/safety.ts`: level of every technique (gentle / intermediate / advanced). Advanced ones need a safety confirmation and sit in a closed library section.
- `src/data/techMeta.ts`: style and origin of each technique (the old "evidence" labels were removed from the cards)

## Science claims and their sources (do not add numbers without a source)

The 18% oxygen and 25% REM claims were removed because no source could be found. Current sources (linked in the app):
- Slow breathing review: Zaccaro 2018, https://pubmed.ncbi.nlm.nih.gov/30245619/
- Nasal vs mouth breathing, about 10% higher blood oxygen: Lundberg 1996, https://pubmed.ncbi.nlm.nih.gov/8971255/
- Cortisol, 8 weeks of diaphragmatic breathing: Ma 2017, https://pmc.ncbi.nlm.nih.gov/articles/PMC5455070/
- Blood pressure meta-analysis: https://pubmed.ncbi.nlm.nih.gov/31331557/
- HRV and mortality: Tsuji 1994, https://pubmed.ncbi.nlm.nih.gov/8044959/
- Immune response (small study, combined training): Kox 2014, https://pubmed.ncbi.nlm.nih.gov/24799686/
- Mood, cyclic sighing: Balban 2023, https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947/
- CO₂ and the urge to breathe: https://www.ncbi.nlm.nih.gov/books/NBK482414/
- The summaries were written from search results, not full-paper reads. Verify before quoting.

## Still open

1. **Test on a real phone** (never done): audio and ambient sounds, haptics, screen-off audio and lock-screen Stop, back button, eyes-closed mode, the Google Calendar link opening from the Android app, how the flower and icons look.
2. **Replace YouTube search links** with specific vetted videos (`YT_LINKS` in `src/data/techniques.ts`, plus links in `BellyBreathingScreen.tsx` and `BreathScienceScreen.tsx`). Postponed on purpose.
3. The old native-notification reminder code still exists in `src/lib/native.ts` and `ReminderPanel.tsx` but nothing in the app shows it anymore (reminders are calendar-based now). Remove or re-add as you prefer.
4. Optional: remove the unused `artifacts/api-server` and `lib/*` packages; release-signed APK and Google Play.
5. The Android workflow can fail on its "publish" step when a branch push and a main push run at the same moment (both write the same release). The APK is still built; re-run the failed job.

## Accounts to tidy (owner action)

- Delete the stray branch `claude/code-review-ld7oqr` and, once finished, `claude/inspiring-franklin-uzsi9w` (https://github.com/joaof0000/the-breathing-app/branches). Automated tools here were not allowed to delete branches.
- Delete the Cloudflare API token used for deployment (Cloudflare → My Profile → API Tokens) when you no longer need automated deploys.
- Anthropic console: keep a spending limit and auto-reload off. The coach uses `claude-haiku-5-5` by default (set `COACH_MODEL` on the Worker to change).
- Set the repo variable `VITE_COACH_URL` to https://breathingapp.joaoifilipe.workers.dev if it is not set yet (the coach says "not connected" without it).

## Working with Git here

- Work on a branch, open a PR into `main`, squash-merge. Pushing to `main` redeploys the website and the APK.
- Do not put secrets in the repo.

## Commands

```bash
pnpm install
pnpm --filter @workspace/breathwork run dev     # local dev server
pnpm --filter @workspace/breathwork run build   # production build
pnpm run typecheck
```
