# Environment Setup

1.  Copy `.env.example` to `.env` in the `web` directory.

## Required Keys

### Firebase (Client)

- `VITE_FIREBASE_API_KEY`: Found in Firebase Console > Project Settings.
- `VITE_FIREBASE_AUTH_DOMAIN`: `your-project.firebaseapp.com`
- `VITE_FIREBASE_PROJECT_ID`: `your-project-id`

### Supabase (Client)

- `VITE_SUPABASE_URL`: Found in Supabase Dashboard > Settings > API.
- `VITE_SUPABASE_ANON_KEY`: Found in Supabase Dashboard > Settings > API.

### Server-Side (Vercel Functions)

These keys should be set in Vercel project settings, or `.env` for local testing (do not commit!).

- `FIREBASE_SERVICE_ACCOUNT`: JSON string of your service account key.
- `SUPABASE_SERVICE_ROLE_KEY`: Secret key for admin access (RLS bypass).

## Local Development

Run `npm run dev` to start the frontend.
For API functions, use `vercel dev` if testing serverless functions locally.
