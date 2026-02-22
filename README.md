# Lyrics Display

A minimal web app that displays song lyrics one line at a time with playback controls.

## Features

- Step through lyrics manually with **Previous** and **Next** buttons
- **Play** mode auto-advances every 2 seconds
- Loops back to the start when it reaches the end
- Progress bar and line counter show your position in the song

## Project Structure

```
lyrics-display/
├── index.html                  # App markup
├── styles.css                  # Styles
├── script.js                   # App logic
├── server.js                   # Local development server
└── wichita_lineman_lyrics.txt  # Lyrics file
```

## Running Locally

Requires [Node.js](https://nodejs.org/).

```bash
node server.js
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.
