# Ambagan

> I built this to create a simple bill split app that you can use. Feel free to feedback.

Kanya-kanyang ambag, walang gulo. Track and split bills during outings — offline, no sign-up. One codebase for **Android, iOS and web** (Expo / React Native + TypeScript).

## Features
- Groups for each outing, with the people in it
- Expenses: one payer, shared by any subset of people (e.g. John pays a meal split by 3 of 5)
- Split modes: **equal**, **exact amounts**, **percent**, **shares** (someone counts 2×), **itemized** (assign receipt items; tax, service charge and tip shared by what each person ordered)
- **Multi-currency**: each expense has its own currency; set the rate once (1 USD = 56 PHP)
- **Simplified settle-up**: fewest payments to clear all debts, with *Mark paid* / *Undo*
- **Export** a PDF summary or an Excel workbook and share it from the phone
- All data stays on the device
- Hand-drawn **category doodles** (food, drinks, coffee, transport, stay, groceries, fun, shopping); the category is guessed from the title and can be changed

Step-by-step GitHub and Google Play instructions: [docs/PUBLISHING.md](docs/PUBLISHING.md).

## Languages
English is the default. Tap **🌐** on the home screen to switch; the choice is remembered on the device.
Included: English (`en`), Taglish (`tl`, English with Filipino in parentheses), Filipino (`fil`), Español (`es`), Português (`pt`), Français (`fr`), Deutsch (`de`), Bahasa Indonesia (`id`), Tiếng Việt (`vi`), ไทย (`th`), हिन्दी (`hi`), 中文 (`zh`), 日本語 (`ja`), 한국어 (`ko`).
The translations other than English and Taglish were written by AI. Have a native speaker check them before a public release.

To add a language (e.g. Cebuano):
1. Copy `src/i18n/en.ts` to `src/i18n/ceb.ts`, rename `en` to `ceb`, type it as `Strings`, and translate the text.
2. Add `{ code: 'ceb', name: 'Sinugbuanon', english: 'Cebuano', strings: ceb }` to `LANGUAGES` in `src/i18n/index.tsx`, and add it to the list in `__tests__/languages.test.ts`.
3. Run `npm run typecheck` and `npm test`. They report any text you missed or left empty.

PDF and Excel exports use the chosen language too.

## Run it on a new PC
1. Install **Node.js LTS** (https://nodejs.org) and **Git** (https://git-scm.com).
2. In this folder:
   ```
   npm install
   npm test          # money math tests
   npm run web       # opens in the browser
   npm start         # shows a QR code: scan it with the free "Expo Go" app on your phone
   ```

## Put it on GitHub
1. Create an empty repository on github.com (no README), e.g. `ambagan`.
2. In this folder:
   ```
   git remote add origin https://github.com/<your-username>/ambagan.git
   git push -u origin main
   ```

## Build the iOS / Android apps (later)
Use Expo's EAS build service (free tier available; no Mac needed for iOS builds):
```
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android   # .apk/.aab for Play Store
eas build --platform ios       # needs an Apple Developer account ($99/yr) to install on devices / App Store
```
Google Play needs a one-time $25 developer account.

## Pricing plan
- **Free:** the core app — outings, all split types, settle-up, every language.
- **Ambagan Plus:** a one-time purchase, no subscription.
  - Philippines: **₱120**
  - Other countries: about **US$3** (the store's $2.99 price point, with local equivalents)
- Set this in the stores as a "non-consumable" in-app purchase with per-country prices.
  - Google Play accepts any price.
  - Apple uses fixed price points, so pick the one closest to ₱120.
- Not built yet: the Plus features and the purchase code still need adding. That needs a Google Play developer account (one-time US$25) and/or an Apple account (US$99/year).
- Revisit a subscription only if syncing between friends' phones is added.

## Code map
| Path | What |
|---|---|
| `src/split.ts` | All split / balance / settle-up math (pure, unit tested) |
| `src/model.ts` | Data types and money helpers (amounts are integer cents) |
| `src/store.tsx` | Offline storage on the device |
| `src/export.ts` | PDF and Excel export |
| `src/logo.ts` | The logo (receipt torn into 3 strips). `node scripts/make-icons.ts` regenerates the app icons |
| `src/ui.tsx` | Receipt-doodle UI kit: receipts, stamps, highlighter chips |
| `src/screens/` | Home, group, group edit, expense edit screens |
| `__tests__/` | Tests (`npm test`) |

## Ideas for later
- Sync between friends' phones (e.g. Supabase free tier) and shareable group links
- Receipt photo scanning to pre-fill itemized bills
- A separate **trip planner** app that reuses `src/split.ts` (itinerary, budget vs. actual)
