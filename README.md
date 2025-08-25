# Produce Storage • Full-Stack Prototype (StackBlitz Ready)

This project mirrors your **Produce Storage** Figma pages with a React frontend and an Express backend.
It runs fully in the browser on **StackBlitz (WebContainers)** — no local install required.

## Quick Start on StackBlitz
1. Go to **stackblitz.com** → click **"Code"** → **"Upload Project"** and upload this ZIP.
2. Wait for deps to install (StackBlitz will run `npm install`).
3. In the terminal (at the repo root), run:
   ```bash
   npm run dev
   ```
4. StackBlitz will open two ports:
   - **5173** → Vite (frontend)
   - **4000** → Express (backend)
5. Open the frontend preview; it will talk to the backend at `http://localhost:4000/api`.

> Tip: If ports don’t auto-open, use the **Ports** panel in StackBlitz.

## Features Mapped to Stories
- **Inventory list** with product, storage, qty, status, expiry.
- **Search & filters** by category + storage.
- **Detail view** with badges and history.
- **Record outputs** with validation and error states.
- **Adjust quantity** (quick +10/−10).
- **Soon-to-expire alerts** (≤14 days).
- **Trends chart** for quantities.

## Scripts
- **root**: `npm run dev` — runs backend and frontend concurrently.
- **backend**: `npm run dev` — starts Express on `:4000`.
- **frontend**: `npm run dev` — starts Vite on `:5173`.

---

When you're ready, we can wire this to real data and auth, and refine the UI to exactly match Figma spacing/typography.
