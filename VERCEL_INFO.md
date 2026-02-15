# Understanding the Vercel Setup

You asked about the "Vercel part". Here is a simple explanation of how your app is structured and why we need Vercel Serverless Functions.

## 1. Client vs. Server

Your application has two parts:

- **The Frontend (`web/src`)**: This is the React app that runs in your users' browsers. It handles the UI (maps, buttons, forms).
- **The Backend API (`web/api`)**: These are secure functions that run on Vercel's servers.

## 2. Why do we need the Backend API?

We need to perform sensitive actions that **cannot** be done safely in the browser:

1.  **Verifying Users**: When a user logs in, we need to verify their identity securely with Firebase.
2.  **Updating the Database**: We need to add the user to our Supabase database with special "Admin" privileges to ensure their data is correct.

If we did this in the browser, we would have to expose our **Secret Keys** (`SUPABASE_SERVICE_ROLE_KEY`, `FIREBASE_SERVICE_ACCOUNT`). Hackers could steal these keys and delete your entire database.

## 3. How `api/auth/sync.js` works

This is a **Vercel Serverless Function**. It acts like a mini web server that only runs when called.

1.  **Frontend**: User logs in -> gets an `idToken`.
2.  **Frontend**: Sends this `idToken` to `/api/auth/sync`.
3.  **Vercel Function**:
    - Receives the token.
    - Uses the **Secret Firebase Key** to verify it's real.
    - Uses the **Secret Supabase Key** to save the user to the `users` table.
    - Returns "Success" to the frontend.

## 4. How to run it

- **Locally**: When you run `npm run dev` (or `vercel dev`), Vercel simulates this backend environment so you can test it on your computer.
- **Production**: When you deploy to Vercel, they automatically turn files in `api/` into these serverless functions.
