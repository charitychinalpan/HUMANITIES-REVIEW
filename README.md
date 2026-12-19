# G8 Humanities Review (GitHub Pages)

## Files
- `index.html` the quiz students open
- `Code.gs` the score-saving script (goes in Google Apps Script, NOT in GitHub)

## Setup (about 10 minutes)
1. Create a new Google Sheet (any name).
2. In the Sheet: Extensions > Apps Script. Delete the sample code, paste all of `Code.gs`, and replace `PUT_YOUR_PASSCODE_HERE` with your passcode. Save.
3. Deploy > New deployment > type: Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy and allow permissions.
4. Copy the Web app URL (ends with `/exec`).
5. Open `index.html`, find `const ENDPOINT="PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE";` and paste your URL between the quotes.
6. Upload `index.html` to a GitHub repository (the file must be named `index.html`).
7. Repo Settings > Pages > Deploy from a branch > main / root. Your link will be `https://YOURNAME.github.io/REPO/`.

## Seeing scores
- On the page, tap **🔒 Teacher** (top right), log in, and the scores appear.
- Or open the Google Sheet, where every attempt is a row.

If you change `Code.gs` later: Deploy > Manage deployments > edit > New version.
