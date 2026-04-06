# Grammar Tool

A **self-hosted** web app that improves grammar and style with AI. You bring your own API key from [Anthropic](https://www.anthropic.com/) or [OpenAI](https://openai.com/)—no subscription to a separate “grammar” product.

It is **super lightweight**: one simple page to open when you need a polish, not a heavy suite or an extension that follows you everywhere. If **English is your second language** and you write in lots of different apps (email, docs, chat, tickets), keeping this tab or a self-hosted URL handy is an easy way to drop in a paragraph, improve the grammar and flow, and paste it back—without relying on flaky live scanning in every browser tab.

## Why use this instead of a paid grammar service?

Popular grammar tools often charge a monthly fee, inject scripts into every site you visit, or run **live scanning** in the browser. That can feel heavy, flaky, or intrusive.

This project is different:

- **Small surface area** — Few moving parts compared with big grammar products; you run a tiny dev stack or a static build plus an optional proxy for Claude.
- **Copy, paste, done** — You paste text into one page. There is no always-on extension, no red underlines chasing your cursor across the whole web, and none of the odd behavior that sometimes comes with live scanning.
- **You control the stack** — Run it on your machine or on a server you trust. Your text goes to the AI provider you configure, not to a black-box grammar SaaS.
- **Pay only for API usage** — You pay Anthropic or OpenAI for tokens, not for a dedicated grammar-subscription tier.

It is a small, focused tool: open the page, paste, optional instructions, refine if you want, copy the result.

## Features

- Paste any text — the model improves wording and style without treating your text as chat “commands”
- Optional **Instructions** (tone, audience, formality)
- **Refinement** — iterate on the latest output with short follow-ups
- **Copy** button for the result
- **Claude** or **GPT-4o** (via keys in `.env`)
- Keeps newlines, indentation, and spacing as much as possible

## What you need

- **Node.js** (LTS is fine)
- An **API key** from Anthropic and/or OpenAI, depending on which model you want to use

## Setup (self-host)

1. Clone or download this repo.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file from the example:

   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and add your key(s):

   ```
   ANTHROPIC_API_KEY=sk-ant-...      # for Claude (used by the local proxy)
   VITE_OPENAI_API_KEY=sk-...        # for OpenAI in the browser (optional)
   ```

   Keep `.env` private; it is listed in `.gitignore`.

## How to run it

Start the UI and (if you use Claude) the small local proxy that avoids browser CORS issues:

```bash
npm run dev:all
```

Then open [http://localhost:5173](http://localhost:5173).

**Windows (`start.bat`):** At the repo root, `start.bat` is a small optional helper (a few lines) that does the same as the commands above: it `cd`s to this folder, opens a **new** Command Prompt titled “Grammar Tool” running `npm run dev:all`, waits **about four seconds** so Vite can start listening, then opens `http://localhost:5173` in your default browser. Run `npm install` and configure `.env` first, same as for the manual flow. When you are finished, close that “Grammar Tool” window to stop the dev server and proxy.

- **Port 5173** — Vite dev server (the page you use)
- **Port 3001** — Express proxy for the Anthropic API (needed for Claude)

If you **only** use OpenAI, you can run `npm run dev` and rely on the key from `.env` in the UI path you already use.

For a static build to host elsewhere:

```bash
npm run build
npm run preview   # optional local check of production build
```

Point your reverse proxy (or static host) at the built assets as you would for any Vite app; you still need the Anthropic proxy process wherever you use Claude, or only client-side OpenAI if that is your setup.

## How to use the app

1. Open the app in your browser (after `npm run dev:all` or your deployed URL).
2. Choose the **provider** (Claude or OpenAI) if the UI offers it.
3. **Paste** your text into the main box (email, essay, doc chunk—anything).
4. Optionally fill **Instructions** (e.g. “shorter”, “more formal”, “UK English”).
5. Submit and read the **Improved** text.
6. Use **Refinement** to nudge the result (“less stiff”, “keep bullet list”).
7. Click **Copy** when you are happy and paste back into your document.

No browser extension is required; nothing runs on third-party sites unless you deploy this app yourself and open it there.

## Project structure

```
src/
  components/     # InputPanel, OutputPanel, RefinementBox
  hooks/          # useGrammarSession
  providers/      # Claude and OpenAI + shared prompt
  server/         # Express proxy for Anthropic (CORS)
  App.tsx
  styles/app.css
```
