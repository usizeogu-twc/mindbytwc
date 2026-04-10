# MindByTWC — Deployment Guide

## Overview

MindByTWC is a React + Vite single-page app deployed on Vercel, with a Google Apps Script backend saving data to Google Sheets. Follow these steps in order.

---

## Step 1 — Upload to GitHub

1. Go to **github.com** and create a new repository called `mindbytwc`
2. Keep it set to **Public**
3. Click **Create repository**
4. On the next screen, click **uploading an existing file**
5. Open the `mindbytwc` folder on your computer
6. **Drag and drop all files and folders** from inside `mindbytwc` directly onto the GitHub upload area
   - Make sure you see: `src/`, `api/`, `apps-script/`, `public/`, `package.json`, `vite.config.js`, `vercel.json`, `index.html`, etc.
   - Do NOT drag the `mindbytwc` folder itself — drag the contents
7. Click **Commit changes**

---

## Step 2 — Deploy on Vercel

1. Go to **vercel.com** and log in (use your GitHub account)
2. Click **Add New Project**
3. Find and select your `mindbytwc` repository
4. Under **Configure Project**:
   - Framework Preset: **Vite**
   - Root Directory: leave blank (or `.`)
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**

The first deployment will succeed but the Google Sheets connection won't work yet — that is fine, we set that up next.

---

## Step 3 — Set Up Google Apps Script

1. Go to **sheets.google.com** and create a new blank spreadsheet
2. Name it **MindByTWC Data**
3. In the menu, go to **Extensions → Apps Script**
4. Delete all the default code in the editor
5. Open the file `apps-script/Code.gs` from the `mindbytwc` folder and copy all of its contents
6. Paste into the Apps Script editor
7. Click **Save** (the floppy disk icon)
8. Click **Deploy → New Deployment**
9. Click the gear icon next to "Type" and select **Web App**
10. Set:
    - Description: `MindByTWC Backend`
    - Execute as: **Me**
    - Who has access: **Anyone**
11. Click **Deploy**
12. If asked to authorise, click **Authorise access** and follow the prompts
13. **Copy the Web App URL** — it will look like:
    `https://script.google.com/macros/s/AKfycb.../exec`

---

## Step 4 — Add Environment Variables in Vercel

1. Go to your Vercel project dashboard
2. Click **Settings → Environment Variables**
3. Add the following variables:

| Name | Value |
|------|-------|
| `GOOGLE_SCRIPT_URL_MIND` | The Web App URL you copied in Step 3 |
| `DASHBOARD_SECRET_MIND` | `UsiTwcMind2026` |

4. Click **Save** for each one
5. Go to **Deployments** and click **Redeploy** on your latest deployment

---

## Step 5 — Test Everything

1. Visit your live Vercel URL (e.g. `https://mindbytwc.vercel.app`)
2. Complete the **Life Diagnosis** from start to finish — submit with your name and email
3. Check your Google Sheet — you should see a new row appear in the **Clients** tab
4. Visit `/anchor` and submit a **Network Member** application
5. Check your Google Sheet — a new row should appear in the **Network Members** tab
6. Visit `/dashboard` and log in with password: **UsiTwcMind2026**
7. You should see both submissions appear in their respective tabs

---

## Dashboard Access

URL: `https://your-vercel-url.vercel.app/dashboard`
Password: `UsiTwcMind2026`

The dashboard has two tabs:
- **Clients** — everyone who has submitted a form (life diagnosis, mentor intake, anchor client, productivity enquiry)
- **Network Members** — professionals who have applied to join the Anchor Network

You can search by name, email, service or role, and export either tab as a CSV.

---

## Pages & Routes

| URL | Page |
|-----|------|
| `/` | Landing page |
| `/diagnosis` | Life Diagnosis (5-step assessment) |
| `/results` | Diagnosis results & recommendations |
| `/mentor` | Mentor Before The Mirror + Compass Suite intake |
| `/anchor` | The Anchor Network (client + provider tabs) |
| `/productivity` | The Productivity Bundle |
| `/books` | The Bookstore (links to linktr.ee/estherusi) |
| `/dashboard` | Admin dashboard |

---

## Contact & Links

- Email: support@thewellbeingc.com
- Calendly: https://calendly.com/thewellbeingcognoscente
- Website: https://usi101.com
- Bookstore: https://linktr.ee/estherusi

---

## Troubleshooting

**Dashboard says "Could not load data"**
- Check that `GOOGLE_SCRIPT_URL_MIND` is set correctly in Vercel
- Re-deploy after adding environment variables

**Form submits but no data in Google Sheet**
- Open your Apps Script project → Run the `doPost` function manually to check for errors
- Make sure you redeployed the Apps Script after making any changes

**Build fails on Vercel**
- Check that all files are uploaded correctly, including `vercel.json`
- Confirm the root directory is not set to a subfolder
