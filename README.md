# Segmented Control UI Upgrade

A responsive recreation of the UI shown in the supplied video, implemented with plain HTML, CSS and JavaScript.

## Features
- Basic segmented control with an animated underline.
- Premium segmented control with a sliding highlighted background.
- Grid, List and Board states.
- Accessible button states using `aria-pressed`.
- Responsive layout for mobile and desktop.
- Live preview changes when the premium control is used.
- No frameworks, packages or build step required.

## Run locally

### Option 1: Open directly
Open `index.html` in a modern browser.

### Option 2: Start a local server
From this directory run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Project structure

```text
segmented-control-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity note
The supplied video shows the interface and code panels at a small scale. The source text is not sufficiently legible for reliable verbatim extraction. This project is a clean, runnable implementation reconstructed from the visible design and interactions, not a byte-for-byte copy of the video's original source.
