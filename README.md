# Spedia — interactive prototype

![Spedia: a K12 learning app, audit & redesign](media/social-preview.png)

Clickable prototype of the Spedia redesign: a K12 learning app for school students in Kuwait, with an Arabic (right-to-left) layout shown in English.

Live: https://volkova.website/spedia-prototype/ · Case study: https://volkova.website/spedia.html

Scenarios: sign-up and onboarding, purchase through a parent, home, course page, quiz, achievements, Live and account.

## Run

```
npm install
npm run dev          # prototype
npm run storybook    # design system
```

`npm run build` writes the site to `dist/`, `npm run build-storybook` adds the design system to `dist/storybook/`.

## How it is made

- `src/ds/` is the design system: tokens in `src/styles.css` (`@theme`), components in TypeScript, laid out right to left with logical properties. Stories are in `src/stories/`.
- Motion: times and curves are tokens in `src/ds/motion.tsx`, with a reduced motion version of every animation. Storybook has a story for each one with duration and easing controls.
- `src/screens/` holds screens built from those components (sign-up, log in and onboarding, the course page, the lesson, the quiz and its result).
- The other screens still come from the design canvas: `design/boards/` is a snapshot, `tools/gen.py` turns it into `src/generated/`. They are replaced block by block.
- `src/proto/` is the page around the phone: scenarios, navigation and purchase state (guest, nothing bought, waiting for the parent, paid).

Prices, names and numbers on the screens are sample data.
