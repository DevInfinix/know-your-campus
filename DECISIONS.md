# Project Decisions

This document records architectural decisions and library choices.

## 2026-02-15: Initial Tech Stack

### Web Framework

- **Choice:** **Vite + React**
- **Rationale:** User requested stability and modern tooling over Create React App (which is in maintenance mode). Vite offers faster dev server and better build performance.
- **Alternatives Considered:** Create React App (maintenance mode), Next.js (too heavy/opinionated for this phase).

### UI Component Library

- **Choice:** **HeroUI v2**
- **Rationale:** Beautiful, accessible, modern design system. Explicitly requested by user requirements.
- **Dependencies:** Requires Tailwind CSS v3+.
- **Docs:** [heroui.com](https://heroui.com)

### Image Cropper

- **Choice:** **react-perspective-cropper**
- **Rationale:** Specific requirement for 4-point perspective cropping. This library is specialized for exactly that use case.
- **Alternatives:** `react-image-crop` (rectangle only), `react-advanced-cropper` (requires custom stencil implementation).

### Polygon Annotation

- **Choice:** **React Konva**
- **Rationale:** Industry standard for complex 2D canvas interactions in React. Declarative API makes managing polygon state (array of points) much easier than raw Canvas API.
- **Alternatives:** `fabric.js` (imperative), `react-canvas-draw` (too basic).

### Image CDN

- **Choice:** **ImageKit**
- **Rationale:** Generous free tier (20GB/mo), excellent React SDK, real-time URL-based transformations.
- **Method:** Use `imagekit-javascript` or `@imagekit/heroui-react` if available, otherwise standard SDK.
- **MCP Usage:** Will use ImageKit MCP for project setup if needed.

### CI / Hosting

- **Choice:** **GitHub Actions + Vercel**
- **Rationale:** Vercel is the optimal host for React/Vite apps with serverless functions (needed for our Auth Sync API). GitHub Actions provides flexible CI for lint/test.

### Database & Auth

- **Choice:** **Supabase (DB/Storage) + Firebase (Auth)**
- **Rationale:** Strong separation of concerns. Firebase Auth is robust (Google/Phone providers). Supabase Postgres offers RLS and strong data integrity.
- **Integration:** Auth Sync API (Vercel Function) will bridge the two via ID tokens.

### MCP Usage Log

- **2026-02-15:** Used **Context7** to research libraries (croppers, HeroUI, testing).
- **2026-02-15:** Will use **Stitch** for UI iteration.
- **2026-02-15:** Will use **Supabase** and **Firebase** MCPs for backend setup.
