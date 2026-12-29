# Oh Shoot AI

A responsive, meme-fueled AI chat website powered by Google's Gemini API. The site uses the four supplied Oh Shoot images, keeps chat history in the visitor's browser, and renders code replies in copyable code windows.

## Run locally

1. Install Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local`.
3. Put your Google AI Studio key in `.env.local`:

   ```env
   OH_SHOOT_API_KEY=your_real_key_here
   ```

4. Install dependencies and start Next.js:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000.

## Deploy to GitHub + Vercel

1. Create a new empty GitHub repository named `oh-shoot-ai`.
2. From a terminal opened inside this folder, run the following (replace the URL with your new repository URL):

   ```bash
   git init -b main
   git add .
   git commit -m "Launch Oh Shoot AI"
   git remote add origin https://github.com/YOUR_USERNAME/oh-shoot-ai.git
   git push -u origin main
   ```

3. In Vercel, choose **Add New → Project**, import the GitHub repository, and keep the detected Next.js settings.
4. In **Project Settings → Environment Variables**, add `OH_SHOOT_API_KEY` with your Google AI Studio key. Add it for Production (and Preview/Development if wanted).
5. Deploy. When the deployment finishes, open the Vercel URL and test a chat.

**Important:** Never put the API key in a `NEXT_PUBLIC_` variable or commit it to GitHub. The key is read only by the server-side `/api/chat` route. The included `.gitignore` excludes `.env` files.

## Gemini model

The server currently calls `gemini-3.5-flash-lite`, selected as a lightweight Gemini model with free-tier availability documented in Google's Gemini API community guidance as of December 2026. Model access and free-tier quotas can change; check Google AI Studio if your key returns a model or quota error.

## Project structure

- `app/page.tsx` — responsive chat interface and Oh Shoot landing screen
- `app/globals.css` — responsive visual design and animations
- `app/api/chat/route.ts` — secure Gemini API proxy and Oh Shoot system prompt
- `public/characters/` — supplied mascot images
- `.env.example` — environment variable template
