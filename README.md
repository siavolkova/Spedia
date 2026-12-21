# Spedia — interactive prototype

Clickable prototype of the Spedia redesign: a K12 learning app for school students in Kuwait, with an Arabic (right-to-left) layout shown in English.

Live: https://volkova.website/spedia-prototype/ · Case study: https://volkova.website/spedia.html

Scenarios: sign-up and onboarding, purchase through a parent, home, course page, quiz, achievements, Live and account.

## Run

```
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`.

## How it is made

- `design/boards/` holds the screens as they are drawn on the design canvas (absolute layout, 390 px wide).
- `tools/gen.py` turns them into React components in `src/screens/` and marks what can be tapped. The tap rules are the `NAV`, `BACK` and `CLOSE` tables at the top of the script. After a change to a board or a rule, run `npm run gen`.
- `src/flows.js` lists the scenarios of the side menu and picks screens that depend on what the student bought (guest, nothing bought, waiting for the parent, paid).
- `src/Phone.jsx` fits the 390 × 844 screen into the window and keeps the status bar and the bottom bar in place while a tall screen scrolls.

Prices, names and numbers on the screens are sample data.
