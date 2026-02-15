# Know Your Campus - Web Admin

Web admin portal for managing campus maps, committees, and events.

## Tech Stack

- **Framework**: Vite + React
- **UI**: HeroUI v2 + Tailwind CSS
- **Auth**: Firebase Auth (Google/Phone)
- **Database**: Supabase (Postgres + RLS)
- **Storage**: Supabase Storage
- **CDN**: ImageKit
- **Maps**: React Konva (Polygon Editor) + react-perspective-cropper

## Setup locally

1.  Clone the repo:

    ```bash
    git clone https://github.com/DevInfinix/know-your-campus.git
    cd know-your-campus/web
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Configure environment:
    Copy `.env.example` to `.env` and fill in Firebase/Supabase keys.

4.  Start dev server:
    ```bash
    npm run dev
    ```

## Development Workflow

- Follow `DECISIONS.md` for architectural guidelines.
- Use Conventional Commits (`FEAT:`, `FIX:`, `DOCS:`).
- Run `npm test` before pushing.
