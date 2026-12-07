# English Learners for Android

Practise spoken English with real people: live voice rooms, one-to-one calls and a practice partner.

**[Download the latest version](https://github.com/ELenglishlearners/English-Learners-Download/releases/latest/download/EnglishLearners.apk)** (Android 7 or newer)

## Install it

1. Open the link above on your phone. If your browser warns you about the file, choose to keep it.
2. Open **EnglishLearners.apk** from your notifications or Downloads.
3. If Android asks, tap **Settings**, turn on **Allow from this source**, and go back.
4. Tap **Install**, then **Open**, and create your account with your email.

**From the Releases page:** open [Releases](https://github.com/ELenglishlearners/English-Learners-Download/releases), choose the version at the top, and tap **EnglishLearners.apk** under **Assets**. The "Source code" files are only this website, not the app.

**From a computer:** download the APK, connect the phone with USB debugging on, and run `adb install -r EnglishLearners.apk`.

## Update it

Download the latest version and install it over the old one. You keep your account and stay signed in.

## If it doesn't install

| Message | What to do |
| --- | --- |
| App not installed | Uninstall any early test version, then try again. This removes old chat messages from the phone. Check your free storage too. |
| Not compatible with your phone | Use [EnglishLearners-32bit.apk](https://github.com/ELenglishlearners/English-Learners-Download/releases/latest/download/EnglishLearners-32bit.apk). |

To check a file, compare `sha256sum EnglishLearners.apk` with `SHA256SUMS.txt` in the same release.

There is no iPhone app yet; use [englishlearners.in](https://englishlearners.in).

---

## For the team

This public repository holds the download page and the released apps. The app's code is in a private repository, which publishes each release here by itself. **Never put code, keys or settings files here.**

**Turn the website on (once):** Settings → Pages → Deploy from a branch → `main`, `/ (root)`. It appears at `https://elenglishlearners.github.io/English-Learners-Download/`.

**Use your own address (optional):** in Settings → Pages, set the custom domain, for example `app.englishlearners.in`. In Cloudflare, add a CNAME record `app` → `elenglishlearners.github.io`, DNS only.

If this repository's name or owner changes, change it in `index.html`, `latest.js` and this file.
