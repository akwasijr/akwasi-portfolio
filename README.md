# React + Vite

## Selected Work deck

`src/components/WorkDeck.jsx` presents projects as a four-card stack with a
large front card. Project content and full case studies remain in
`src/sections/CaseStudies.jsx`. The deck advances only on request: previous/next
buttons, left/right arrow keys, Home/End, or a horizontal touch swipe. Opening a
case study preserves the selected card; Back to work or Escape returns to it.

The deck uses monochrome tokens in `src/styles/tokens.css`, with no card borders,
shadows or autoplay. Its short transitions respect live reduced-motion changes.
The original screenshots remain unchanged; 480px and 960px WebP copies live in
`public/assets/projects/deck/`. Regenerate those copies from a project's original
`image` when changing its cover, preserving the image's aspect ratio.

## About portrait

`src/components/AnimatedPortrait.jsx` renders the approved face illustration.
`src/assets/akwasi-face.json` contains the 32 native paths extracted from the dark
artboard of `akwasi-face-v1.ai`; keep their layer names when updating the artwork.
The original Illustrator file is retained in `~/Desktop/Akwasi-About-Illustration/`.

The portrait follows mouse/pen movement with bounded eye movement and a small
head tilt, plus a short entrance and occasional blink. Tracking and blinking
pause offscreen or in hidden tabs, and are disabled for reduced motion. Touch
scrolling is unchanged. Colours and portrait sizing are in `src/styles/tokens.css`.
Moving close to the face brings out a small smile; the eyebrow nearest the pointer
raises gently. Click, tap, or activate the portrait button with Enter/Space to wink.
Automatic blinks wait for a wink to finish. Reduced motion also disables these
expressions and the wink button.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
