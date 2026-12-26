# Rakhi & Vivek Wedding Invitation

## 1. Google Sheet jodna
1. Nayi Google Sheet banayein. Extensions > Apps Script kholein.
2. `google-sheet/Code.gs` ka poora code paste karke Save karein.
3. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**.
4. Permission allow karein aur `/exec` wala URL copy karein.
5. `docs/config.js` aur `public/config.js` me `window.RSVP_URL = "URL";` likhein.

Code.gs badalne par: Deploy > Manage deployments > Edit > New version.

## 2. GitHub Pages
1. Repository me ye saari files upload karein (`docs` folder ke saath).
2. Settings > Pages > Deploy from a branch > `main`, folder `/docs` > Save.

## Code badalna ho
`src/` me edit karein, phir `npm install` aur `npm run build`.
