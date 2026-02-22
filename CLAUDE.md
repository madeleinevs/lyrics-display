# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running Locally

```bash
node server.js
```

Open http://localhost:8080. No install step — there are no npm dependencies.

## Architecture

This is a no-build, no-framework static web app served by a minimal Node.js HTTP server.

**Data flow:** `server.js` serves static files → browser loads `index.html` → `script.js` fetches `wichita_lineman_lyrics.txt` via `fetch()` → splits on newlines, trims, and filters blank lines → renders one line at a time.

**Lyrics file format:** Plain text, one lyric per non-blank line. Blank lines (e.g. stanza breaks) are stripped at load time (`script.js:15`). To add or swap songs, replace or add a `.txt` file and update the `fetch()` call in `script.js`.

**State in `script.js`:** Three globals — `lines[]` (parsed lyrics), `index` (current position), `timer` (interval ID for auto-play). `show(i)` is the single render function; it handles wrapping via modulo arithmetic and drives the fade transition + progress bar update.

**`server.js`:** Stdlib-only HTTP server; serves files from `__dirname` with basic MIME type mapping. No routing beyond mapping `/` to `index.html`.
