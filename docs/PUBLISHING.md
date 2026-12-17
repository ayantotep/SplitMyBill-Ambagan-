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

### Step 2: Choose the app's permanent ID
Android needs a unique package name that can **never change** after the first upload,
e.g. `com.yourname.ambagan`. Add it to `app.json`:
```json
"android": {
  "package": "com.yourname.ambagan",
  ...
}
```

### Step 3: Build the Android app file (.aab) with Expo EAS
```powershell
npm install -g eas-cli
eas login                    # create a free account at expo.dev if you don't have one
eas build:configure          # creates eas.json
eas build --platform android --profile production
```
The build runs on Expo's servers (10–30 min). When done, download the **.aab** file from the link it prints.
EAS creates and stores the signing key for you. Don't lose access to the Expo account.

### Step 4: Create the app in Play Console
1. **Create app** → name "Ambagan", default language, App (not game), Free.
   - "Free" here means free to download; the ₱120 Plus unlock is an in-app purchase, added later.
2. Fill in **Dashboard → Set up your app**:
   - **Privacy policy URL**: required. Ambagan keeps everything on the phone, so a short page
     saying "Ambagan does not collect, store or share any personal data; all data stays on your
     device" is enough. You can host it free with GitHub Pages.
   - **App access**: all features available without login.
   - **Ads**: no ads.
   - **Content rating**: answer the questionnaire (utility/finance-type app, no sensitive content).
   - **Target audience**: 18+ (simplest; avoids extra rules for children's apps).
   - **Data safety**: "No data collected" and "No data shared".
   - **Category**: Finance (or Travel & Local).
3. **Store listing**:
   - Short description (max 80 characters), e.g. "Split bills with friends. Offline, fair, and kanya-kanyang ambag."
   - Full description (max 4000 characters).
   - App icon 512×512 PNG: export from `assets/icon.png` (run `node scripts/make-icons.ts` and resize).
   - Feature graphic 1024×500.
   - At least 2 phone screenshots (take them from the app in an Android emulator or your phone).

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
1. Increase `"version"` in `app.json` (e.g. 1.0.0 → 1.0.1). EAS raises the build number automatically
   if you set `"autoIncrement": true` in `eas.json`.
2. `eas build --platform android --profile production`
3. Upload the new .aab as a new release in Play Console (or use `eas submit --platform android`).
