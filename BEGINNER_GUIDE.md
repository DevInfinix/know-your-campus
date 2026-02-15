# Beginner's Guide to Running Know Your Campus

Welcome! This guide will help you set up, run, and test the `Know Your Campus` web admin portal from scratch.

## Prerequisites

1.  **Node.js**: Ensure you have Node.js installed. Run `node -v` in your terminal. You should see `v18` or higher.
2.  **Git**: Ensure Git is installed. Run `git --version`.
3.  **VS Code**: Recommended code editor.

## 1. Initial Setup

1.  **Navigate to the project**:
    Open your terminal and navigate to the `web` folder:

    ```bash
    cd web
    ```

2.  **Install Dependencies**:
    Download all the necessary libraries:

    ```bash
    npm install
    ```

3.  **Environment Variables**:
    You need to configure the connection to Firebase and Supabase.
    - Copy the example file:
      ```bash
      cp .env.example .env
      ```
      (On Windows, you can just manually copy and rename the file in VS Code).
    - Open `.env` and fill in the values (we will help you get these keys in the next steps).

## 2. Running the App

1.  **Start the Development Server**:
    ```bash
    npm run dev
    ```
2.  **Open in Browser**:
    You should see a URL like `http://localhost:5173`. Click it or type it into your browser.
    You should see the "Know Your Campus" landing page with a "Web Admin Portal" button.

## 3. Testing

1.  **Run Automated Tests**:
    To ensure everything is working correctly:

    ```bash
    npm test
    ```

    (Note: We haven't added many tests yet, but this is the command you'll use).

2.  **Linting**:
    To check for code style issues:
    ```bash
    npm run lint
    ```

## 4. Setup Cloud Services (Firebase & Supabase)

### Firebase (Authentication)

**Note:** The automated setup script could not authenticate. Please follow these manual steps:

1.  Go to [console.firebase.google.com](https://console.firebase.google.com/).
2.  Create a new project named "Know Your Campus".
3.  Go to **Project Settings** (gear icon > Project settings).
4.  Scroll down to "Your apps" and click the **Web** icon (`</>`).
5.  Register the app (app nickname: "Web Admin"). You don't need to set up Hosting yet.
6.  You will see a code block with `firebaseConfig`. Copy these values into your `web/.env` file:
    - `apiKey` → `VITE_FIREBASE_API_KEY`
    - `authDomain` → `VITE_FIREBASE_AUTH_DOMAIN`
    - `projectId` → `VITE_FIREBASE_PROJECT_ID`

### Supabase (Database)

1.  Go to [supabase.com/dashboard](https://supabase.com/dashboard).
2.  Create a new project.
3.  Once ready, go to Project Settings > API.
4.  Copy the `Project URL` and `anon` public key into your `.env` file.

## 5. Deployment (Vercel)

1.  Install Vercel CLI:
    ```bash
    npm i -g vercel
    ```
2.  Login:
    ```bash
    vercel login
    ```
3.  Deploy:
    ```bash
    vercel
    ```
    Follow the prompts (set build command to `npm run build` and output directory to `dist`).

Need help? Check `DECISIONS.md` for why we made certain choices.
