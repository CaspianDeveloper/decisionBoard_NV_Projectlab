# Decision Board

A small, responsive web app that helps you make decisions: create a question, add options,
choose, and see the result visually.

**Live demo:** LINK 

> NV ProjectLab · Frontend Junior admission task (NVPL-FE-01)

## Features

### Required
- Create a new decision (question)
- Add options to a decision 
- Choose an option and see the result (percentages + winner)
- Delete a decision (with confirmation)
- Switch between decisions
- Data persists after page reload (localStorage)

### Extra 
- **Validation:** empty, too long (60+ chars) and duplicate (case-insensitive) valuse are 
rejected with an inline error
- **Empty states** for "no decisions yet" and "no options yet"
- **Remove an option** 
- **Tie detection:** "It's a tie: Home, Cafe"
- **Animated percentage bars**
- **Responsive:** 375px mobile (collapsible "My Decisions" menu) and 1280px desktop (sidebar layout)
- **Accessbility:** form labels, `role="radiogroup"` / `role="radio"` with `aria-checked` , 
`aria-current` on the active decision `role="alert"` for errors
- **Rename a decision:** inline edit with validation (Enter to save, Esc to cancel)
- **Dark mode:** toggle in the header, remembers your choice, follows the system theme by
default, no white flash on load
- **Animations:** fade-in for decisions, options and results; respects `prefers-reduced-motion`

## Tech Stack
- React + Vite 
- Tailwind CSS v4 
- localStorage (no backend)
- Deployed on Vercel

## Getting started

```bash
git clone https://github.com/CaspianDeveloper/decision-board.git
cd decision-board
npm install
npm run dev
```

Open https://localhost:5173

Production build: 


```bash 
npm run build
npm run preview
```

## Project Structure 

```
src/
  components/
    DecisionView.jsx        # selected decision: options, choose button, result
    EmptyState.jsx          # shown when there are no decisions
    InlineForm.jsx          # reusable validated input + button
    OptionItem.jsx          # one option with radio, percentage and bar 
    ResultBanner.jsx        # winner / tie / no result yet
    SideBar.jsx             # new decision form + "My Decisions" list
  hooks/
    useDecision.js          # connects reducer + localStorage, exposes actions
  state/
    decisionsReducer.js     # all data changes in one pure function 
  utils/
    id.js                   # unique id generator
    stats.js                # percentages and winners (derived data)
    storage.js              # safe localStorage read/write
    validation.js           # input validation rules
  App.jsx
  index.jsx
```

## Technical decisions

- **`useReducer` instead of many `useState`s.** Every data change lives in one pure function 
with named actions (`decisions/created` ,`option/added` , `option/chosen` , ...). It is easy
to read debug and test.
- **Custom hook `useDecisions`.** Components don't know about the reducer or localStorage.
They call clear functions like `addOption()` or `chooseOption()`.
- **Percentages are derived, not stored** Only each option's  `count` is saved. Percentages and the winner are
calculated by `getStats()` on every render, so the displayed result can never drift away from the real data.
- **Safe persistance.** localStorage reading is wrapped in `try/catch` and the shape is checked.
Corrupted data falls back to an empty state instead of crashing the app. The key is versioned (`decision-board:v1`) to allow future migrations.
- **Reusable `InlineForm`.** The same validated form is used for creating decisions and adding options, so there is no duplicated logic.
- **`key={decision.id}` on `DecisionView`.** Switching decisions remounts the view, so an unconfirmed selection can't leak into another decision.
- **At least 2 options to choose.** A question with one option is not a real decision, so the Choose button stays disabled and a hint explains why.
- **Rounding.** Percentages use `Math.round`, so in rare cases the total can be 99% or 101%.
This is a deliberate trade-off for readibility.

## Handling repeated clicks

> *If the user clicks the same option several times, how do you make sure result isn't calculated incorrectly?*

I seperated **selecting** an option from **confirming** the choice, and protected the count in three layers:

1. **Selecting is idempotent.** Clicking an option only sets `pending={ optionId, token }`. Clicking the same option again keeps the same `pending` value. Nothing is counted, no matter how many times it is clicked.
2. **Counting happens only on "Choose".** The click sends one `option/chosen` action and immediately clears `pending`, which disable the button. A double-click can't count twice from the UI.
3. **The reducer is idempotent too.** Every selection gets a unique `token`. The reducer saves the last processed token per decision, and if the same token arrives again it returns the state unchanged. Even if the action is dispatched twice (fast double-click, React StrictMode, a bug), the vote is counted once.

On top of that, percentages are always **calculated from the counts** rather than stored seperately, so they can't get out sync.

**Why not a debounce/timeout?** A debounce depends on timing (what if the user clicks after 301 ms?).A token-based check is deterministic: one confirmed choice means exactly one count.

Example: Library 3, Home 2, Cafe  1, total 6.That gives **50% / 33% / 17%**.

## Possible improvements 
- Edit option labels and reorder options
- Undo for delete
- Unit tests for `decisionsReducer` and `getStats` (Vitest)
- Export / import decisions as JSON