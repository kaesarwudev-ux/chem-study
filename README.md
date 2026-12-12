# ChemStudy

A study platform for the NZ Chemistry Olympiad: 40 units, micro-lessons, video lessons,
unit quizzes, generated mock exams, flashcards, a 12-week study plan, a formula cheat
sheet, and an interactive periodic table.

Everything runs in the browser and progress is saved to `localStorage` — there is no
backend or build step.

## Getting started

Open `index.html` directly, or serve the folder:

```sh
npx serve .
```

## Deploying

The site is a static project, so Vercel needs no configuration:

```sh
vercel --prod
```

(or import the GitHub repo in the Vercel dashboard).

## Structure

```
index.html        Markup for every view + the liquid-glass SVG filter
style.css         Design system, layout and responsive rules
app.js            Navigation, quizzes, flashcards, plan, progress
data/units.js     40 units: lessons, summaries, formulas, videos
data/elements.js  Periodic table data
data/reference.js Cheat-sheet constants, ions, solubility rules, glossary
```

## Liquid glass

The header uses an SVG displacement filter driven by the element's own alpha field:
the alpha is blurred into a soft edge, its gradient gives the outward edge normal, and
`feDisplacementMap` bends the backdrop along the whole rim, easing back to neutral in
the centre. Full refraction needs a Chromium browser (SVG filters in `backdrop-filter`);
elsewhere the header falls back to a frosted blur.
