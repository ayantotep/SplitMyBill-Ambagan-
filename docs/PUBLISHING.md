# Publishing Ambagan

Two stages: **1. put the code on GitHub**, then **2. release it on the Google Play Store**.
Do stage 1 first: GitHub keeps a safe copy and the history of every change.

---

## Stage 1: Put the code on GitHub

### On the new PC (one time)
1. Install **Git** (https://git-scm.com) and **Node.js LTS** (https://nodejs.org).
2. Unzip `ambagan.zip` somewhere you keep projects, e.g. `Documents\ambagan`.
   The zip already contains the full change history (the hidden `.git` folder).
3. Open PowerShell in that folder and tell Git who you are (shown on every change you save):
   ```powershell
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```
4. Check that it runs:
   ```powershell
   npm install
   npm test
   npx expo start --web
   ```

### Create the repository
1. Sign up or sign in at https://github.com.
2. Click **New repository**. Name it `ambagan`.
   - Choose **Private** if you plan to sell the app and don't want others copying it.
   - Do **not** add a README, .gitignore or license there: the project already has them.
3. GitHub shows a page with commands. Run these in the project folder (replace `YOUR-USERNAME`):
   ```powershell
   git remote add origin https://github.com/YOUR-USERNAME/ambagan.git
   git branch -M main
   git push -u origin main
   ```
   A browser window opens the first time to sign in to GitHub.

### Optional: put your name on the earlier changes
The first commits were saved under a placeholder name ("BillSplit"). To put your name on all of them,
run this **before** the first push:
```powershell
git rebase -r --root --exec "git commit --amend --no-edit --reset-author"
```

### Day to day
After changing something:
```powershell
git add -A
git commit -m "What you changed"
git push
```

---

## Web version (free, works on any phone)

One time: on GitHub, open the repository's **Settings → Pages** and set **Source** to **GitHub Actions**.
After that, every push to `main` tests the app and publishes it to
https://ayantotep.github.io/SplitMyBill-Ambagan-/ (see `.github/workflows/web.yml`).
If you rename the repository, change `experiments.baseUrl` in `app.json` to match.

Data stays in each person's browser. Safari can delete it after 7 days of Safari use without opening
the site, so treat the web version as a trial and export anything you need to keep.

---

## Stage 2: Release on Google Play

### What it costs
- Google Play developer account: **US$25 once**.
- Expo account and build service: free plan is enough to start (builds may wait in a queue).

### Step 1: Create the Play developer account
1. Go to https://play.google.com/console and sign up with a Google account.
2. Choose **Personal** account (or Organization if you register a business; that needs a D-U-N-S number).
3. Pay the US$25 and verify your identity (government ID). This can take a few days.
4. **New personal accounts must run a closed test first:** at least **12 testers** who keep
   the app installed for **14 days** in a row before you can publish publicly.
   Start gathering friends/barkada with Android phones and Gmail addresses now.
   (Google changes these rules from time to time; the Console shows the current requirement.)

### Step 2: Check the app's permanent ID
It is set to `com.ayantotep.ambagan` in `app.json`. Change it there **before the first upload** if you
want another one; after that it can never change.

### Step 3: Build the Android app with Expo EAS
Build settings are in `eas.json`. Create a free account at https://expo.dev, then in the project folder:
```powershell
npx eas-cli login
npx eas-cli init
npx eas-cli build --platform android --profile preview
npx eas-cli build --platform android --profile production
```
- `init` links the project to your Expo account and adds a project ID to `app.json`; commit that change.
- **preview** makes an **.apk** you can install directly on your own phone to try the real app.
- **production** makes the **.aab** for Google Play.

Say yes when asked to generate a new Android Keystore. Expo stores this signing key, so keep access to
your Expo account.

### Step 4: Create the app in Play Console
1. **Create app** → App (not game), Free. The Plus unlock is an in-app purchase, added later.
2. Everything for the listing is in the [`store`](../store) folder. [`store/listing.md`](../store/listing.md)
   has the texts to paste and the answers for each form; the icon, feature graphic and screenshots are beside it.
3. The privacy policy is [`docs/privacy.md`](privacy.md). Use its GitHub address as the privacy policy URL.
4. **Content rating**: answer the questionnaire yourself (utility-type app, no sensitive content).

### Step 5: Test, then publish
1. **Testing → Internal testing**: upload the .aab, add your own Gmail, install from the link, try everything.
2. **Testing → Closed testing**: upload the same .aab, add your 12+ testers, keep it running 14 days.
3. **Apply for production access** (button appears after the closed test), answer the questions.
4. **Production → Create release** → upload → roll out. Google reviews it (a few hours to a few days).

### Later: the ₱120 "Ambagan Plus" unlock
1. Play Console → **Setup → Payments profile**: add your bank details (Google pays out monthly).
2. **Monetize → Products → In-app products** → create `ambagan_plus`, one-time (non-consumable),
   price ₱120 for the Philippines, US$2.99 base for other countries.
3. Add the purchase code to the app (e.g. with `react-native-iap` or RevenueCat). This still needs building.

### Each update after that
1. Increase `"version"` in `app.json` (e.g. 1.0.0 → 1.0.1). EAS raises the build number automatically.
2. `eas build --platform android --profile production`
3. Upload the new .aab as a new release in Play Console (or use `eas submit --platform android`).
