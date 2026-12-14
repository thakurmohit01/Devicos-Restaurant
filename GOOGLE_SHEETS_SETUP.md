# Google Sheets Table Booking Setup Guide

Connect the **Devicos Restaurant & D Lounge Bar** reservation form directly to a Google Sheet in under 3 minutes—no paid backend required.

---

## Step 1: Create Your Google Sheet
1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet.
2. Rename it to **`Devicos Table Reservations`**.

## Step 2: Add the Google Apps Script
1. Inside your Google Sheet, click **Extensions** → **Apps Script**.
2. Delete any starter `myFunction()` code in `Code.gs`.
3. Copy the entire contents of [`google-apps-script.js`](./google-apps-script.js) and paste it into the editor.
4. Click the **Save** icon (or press `Ctrl + S`) and name the project **`Devicos Booking Webhook`**.

## Step 3: Deploy as a Web App
1. Click **Deploy** (top right) → **New deployment**.
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Fill in the settings:
   - **Description:** `Devicos Website Booking Form v1`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(Required so website visitors can submit bookings without logging into Google)*
4. Click **Deploy** and authorize access when prompted (*Advanced → Go to Devicos Booking Webhook*).
5. Copy the generated **Web app URL** (it ends in `/exec`).

## Step 4: Connect to the Website
1. Duplicate `.env.example` in the project root and rename it to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Paste your Web App `/exec` URL into `.env`:
   ```env
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
   *(Alternatively, you can paste the URL into the `GOOGLE_SCRIPT_URL` fallback constant at the top of `src/components/BookingForm.jsx`.)*
3. Restart your dev server (`npm run dev`) or rebuild for production (`npm run build`).

---

## Sheet Columns Created Automatically
On the first booking submission, the script automatically formats a frozen header row with:

`Timestamp` | `Booking Ref` | `Name` | `Phone` | `Email` | `Date` | `Time` | `Guests` | `Seating` | `Occasion` | `Special Requests` | `Status` (`Pending Confirmation`)
