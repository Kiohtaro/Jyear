# Project Handoff: Jyear Scrapbook Journal

## Purpose

This handoff is for transferring the project to another AI coding agent. It summarizes the full conversation context, actual workspace state, current code, requirements, preferences, known bugs, and the exact task that was in progress before this transfer.

The project is a personal interactive scrapbook/journal built as a React/Vite single-page app. It is intended to feel like a physical scrapbook with a 3D opening cover, page/leaf flips, collage pages, interactive envelopes/letters, gaming flip cards, audio, and a draggable reveal dock.

## Current Workspace State

- Workspace root: `C:\Users\Kent\Desktop\Jyear`
- Current working directory in the environment: `C:\Users\Kent\Desktop\Jyear`
- Git repository: none. The environment reports that the workspace is not a git repository.
- Main app source: `src/App.jsx`
- Main app styles: `src/App.css`
- Entry point: `src/main.jsx`
- Global CSS: `src/index.css`
- Scrapbook content/data: `src/scrapbookData.js`
- Audio hook: `src/hooks/useAudioSystem.js`
- Vite config: `vite.config.js`
- Package manifest: `package.json`
- `node_modules` and `dist` exist.
- A Vite dev server was started earlier with `npm run dev -- --host 127.0.0.1`.
- The server was confirmed at `http://127.0.0.1:5173/`.
- A browser page was open to the app and shared in the conversation.

The actual workspace source currently reflects the state after the `23:35` deterministic stack patch, not the complete fixed code that was output in the `23:51` response.

Important transfer distinction:

- At `23:51`, the user reported that the latest change produced 3 overlapping pages side-by-side.
- The assistant then responded with a complete fixed `src/App.jsx` and `src/App.css` code block, with no explanation.
- That response was an output-only code block. It was not applied to the workspace with `apply_patch`.
- Therefore, the actual workspace files currently still contain the prior deterministic-stack implementation, and the exact complete fixed code from the `23:51` response has not been applied.
- The next agent must decide whether to apply that complete fixed code or reimplement the same architecture directly. The handoff records the exact requirements and the output-only code intent, but the actual workspace must be inspected again before editing.

## Project Overview

The app presents a scrapbook journal with:

- A closed cover titled "For My Favorite Person"
- A 3D cover flip
- Spread/page navigation
- An "OUR STORY" collage on the cover back
- A grid-page right page with "in only seventeen..."
- Gaming memories and flip cards
- Cozy diary pages
- Secret/future pages
- Envelope letter modal
- Confetti burst for the secret letter
- Audio/music/sound effects
- A draggable reveal dock for icons/actions
- Keyboard navigation
- Responsive mobile behavior

The original app used React components for individual scrapbook pages and a custom page-turn system. The conversation has repeatedly changed the cover/page architecture while trying to fix cover flip and spread layout bugs.

## Technologies

- React 19
- React DOM 19
- Vite 8
- Framer Motion 15
- Lucide React
- GSAP dependency present but not currently central to the app
- Tailwind CSS/Vite plugin present in config
- Oxlint
- Web Audio API and HTML audio
- CSS 3D transforms and `backface-visibility`
- JavaScript ES modules
- Google Fonts via CSS `@import`

Package scripts:

- `npm run dev` - start Vite dev server
- `npm run build` - production build
- `npm run lint` - oxlint
- `npm run preview` - preview production build

## Folder Structure

```text
C:\Users\Kent\Desktop\Jyear
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── .gitignore
├── .oxlintrc.json
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── scrapbookData.js
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   └── hooks/
│       └── useAudioSystem.js
├── dist/
└── node_modules/
```

The project root currently has no `PROJECT_HANDOFF.md` before this file is created.

## Main Files

### `src/App.jsx`

Main React app. It contains:

- `useMobile()` responsive hook
- `Photo`, `Tape`, `Sticker`
- `WaxEnvelope`
- `IntroLeft`, `IntroRight`
- `GamingCard`, `GamingLeft`, `GamingRight`
- `CozyLeft`, `CozyRight`
- `SecretLeft`, `SecretRight`
- `LetterModal`
- `ConfettiBurst`
- `ClosedCoverArt`
- `EndPage`
- `PageTurnBook`
- `RevealDock`
- `App`

The current actual workspace `PageTurnBook` implementation is the deterministic stack from the `23:35` patch:

- `flippedCount` state
- `leaves` array with:
  - Leaf 0 front: `IntroRight`, back: `GamingLeft`
  - Leaf 1 front: `GamingRight`, back: `CozyLeft`
  - Leaf 2 front: `CozyRight`, back: `SecretLeft`
  - Leaf 3 front: `SecretRight`, back: `EndPage`
- `.half-left` static left underlay
- `.half-right` static right underlay
- `.leaf-cover`
- `.leaf` elements
- `RightPage` static selection
- `LeftPage` static selection

This current implementation is known to be wrong for the newest exact layout requirements. The static `.half-right` / `RightPage` duplicates the right page and, in the latest report, the pages overlap side-by-side.

### `src/App.css`

Main styles. It contains:

- Global journal shell
- Cover styling
- `.stage`
- `.book`
- `.half-left`, `.half-right`
- `.page-turn-stage`
- `.leaf-cover`
- `.leaf`
- `.leaf-face`, `.leaf-front`, `.turn-back`
- Cover front/back styling
- Static underlay/page styling
- Page-specific scrapbook styles
- Audio dock styles
- Letter modal styles
- Responsive media queries

The current actual workspace CSS still has old/legacy selectors from earlier page-turn implementations, including:

- `.turn-leaf`
- `.open-book`
- `.book-spine`
- `.page-turn-stage::after`
- `.leaf-rotator`
- `.underlay-left`
- `.page-right`
- `.leaf-cover.mobile`

Some of these are no longer used by the current `PageTurnBook` JSX, but they remain and can conflict with the desired deterministic layout.

### `src/scrapbookData.js`

Content/data:

- `personName`
- `subtitle`
- `coverTitle`
- `coverHint`
- Placeholder photo objects
- Intro quote/text
- Gaming memories
- Diary heading/notes
- Letter objects

The cover title comes from `scrapbookData.coverTitle`.

### `src/hooks/useAudioSystem.js`

Custom audio hook:

- HTML audio ref
- Web Audio API context
- Tone sequences
- Music/sound toggles
- Fallback chime system
- `startMusic`
- `playPage`
- `playSticker`
- `playOpen`
- `toggleMusic`
- `toggleSound`

The app references `/our-song.mp3`, but the workspace listing did not show `public/our-song.mp3`. The app may fall back to Web Audio tones when the file is missing or playback fails.

### `src/main.jsx`

React entry:

- `StrictMode`
- `createRoot`
- imports `index.css`
- renders `App`

### `src/index.css`

Global:

- Tailwind import
- `html`, `body`, `#root` reset
- body overflow hidden

### `index.html`

Vite entry HTML:

- `root`
- `/src/main.jsx`
- metadata/title

The user initially asked for an attached standalone scrapbook HTML file, but the actual workspace has a React/Vite app. The user clarified that the target was `src/App.jsx + src/App.css`. The current workspace entry should remain Vite/React; do not create a new HTML file.

## Implemented Features

Completed or substantially implemented:

- React/Vite scrapbook app
- Closed cover art "For My Favorite Person"
- Cover back "OUR STORY" collage
- Intro left page
- Grid right page "in only seventeen..."
- Gaming page with 3 flip cards
- Cozy diary pages
- Secret/future page
- Envelope letter modal
- Secret letter confetti
- Audio/sound hook
- Draggable reveal dock
- Keyboard left/right navigation
- Responsive mobile detection
- Placeholder photo system
- 3D CSS cover/page transform work
- `flippedCount` deterministic state in the current actual workspace
- `isFlipping` 800ms lock in current actual workspace
- Cover pointer long-press sound toggle behavior

## Unfinished / Known Bugs

The exact newest bug is still unresolved in the actual workspace:

### Latest reported bug at 23:51

The latest deterministic stack change broke the book into 3 overlapping pages side-by-side:

- Left half: "OUR STORY"
- Middle/wrong overlap: "Player 1 & Player 2" squeezed/clipped
- Far right/clipped: "in only seventeen..."

The user explicitly required:

- Fix ONLY spread/leaf layout in `src/App.jsx` and `src/App.css`
- Do not create a new HTML file
- No flex rows or multiple side-by-side 50% children
- Every leaf/page must occupy the exact same single-page box
- Only reveal via 3D rotation

### Exact architecture required at 23:51

1. One single-page slot geometry for all leaves:

- Every leaf and underlay:
  - `position: absolute`
  - `top: 0`
  - `left: 50%`
  - `width: 50%`
  - `height: 100%`
  - `transform-origin: left center`
  - `transform-style: preserve-3d`
- Left-half underlay:
  - `position: absolute`
  - `top: 0`
  - `left: 0`
  - `width: 50%`
  - `height: 100%`
- Never use flex row/grid to place leaves/pages side-by-side.

2. Correct page order/flipping:

- Closed `flippedCount === 0`:
  - `.book.closed { transform: translateX(-25%); }`
  - Leaf 0 front = cover "For My Favorite Person" at `rotateY(0deg)`
  - Left underlay hidden
  - All other leaves stacked behind Leaf 0 in right slot at `rotateY(0deg)` and occluded by cover
- Spread 1 open `flippedCount === 1`:
  - `.book.open { transform: translateX(0); }`
  - Leaf 0 rotates `rotateY(-180deg)`; back "OUR STORY" lands on left half
  - Leaf 1 sits right slot at `rotateY(0deg)`; front "in only seventeen..." visible right
  - "Player 1 & Player 2" must not be visible
- Spread 2 open `flippedCount === 2`:
  - Leaf 1 rotates `rotateY(-180deg)`; back appears left
  - Leaf 2 front appears right
  - "Player 1 & Player 2" occupies one clean single-page box, never overlaps

3. Strict z-index/backface:

- All leaf faces:
  - `backface-visibility: hidden`
  - `-webkit-backface-visibility: hidden`
  - opaque background
- Flipped leaves (`index < flippedCount`):
  - `transform: rotateY(-180deg)`
  - `z-index: 10 + index`
- Unflipped leaves (`index >= flippedCount`):
  - `transform: rotateY(0deg)`
  - `z-index: 40 - index`
- Top-most unflipped leaf should be above lower unflipped leaves.
- Remove extra `.half-right` static page duplicating Leaf 1 front.
- Leaf 1 front is the right page of Spread 1.

4. Navigation:

- Right click/tap:
  - `setFlippedCount(c => Math.min(maxLeaves, c + 1))`
  - Closed 0 -> 1 opens cover
- Left click/tap:
  - `setFlippedCount(c => Math.max(0, c - 1))`
  - 1 -> 0 closes cover smoothly
- CSS transition:
  - `transform 0.75s cubic-bezier(0.25, 0.8, 0.25, 1)` on leaves and `.book`
  - no instant jumps
- Stop propagation on envelope/cards/polaroids
- Keep icons hidden behind draggable reveal

### Earlier unresolved bugs from conversation

The conversation also contains earlier requirements that remain relevant:

- Right page missing/blank navy when open
- Left-side click immediately closed instead of previous page
- Cover flip broken/looping CSS hacks
- Old `.leaf-back` duplicates
- `.closed-cover` hacks
- `backdrop-filter`
- Filter on 3D ancestors
- Cover/page flip needed deterministic behavior
- Interactive elements must stop propagation
- Icons hidden behind draggable edge handle
- No duplicate cover back
- No opacity fade during cover flip
- Cover front "For My Favorite Person"
- Cover back "OUR STORY" collage
- Right grid page "in only seventeen..."

The latest exact architecture supersedes earlier page-turn implementations, but the user explicitly said to preserve the working 3D cover flip from closed to Spread 1. The latest output code attempted to satisfy this by a persistent leaf stack.

## Exact Task Before Transfer

The immediate task was:

> Fix ONLY the spread/leaf layout in `src/App.jsx` and `src/App.css`. Do NOT use flex rows or multiple side-by-side 50% children. Every leaf/page must occupy the EXACT same single-page box and only be revealed via 3D rotation.

The user reported:

- Left half: "OUR STORY"
- Middle wrong overlap: "Player 1 & Player 2" squeezed/clipped
- Far right clipped: "in only seventeen..."

The required next step is to replace the current side-by-side/static-underlay architecture with a deterministic persistent 3D leaf stack where:

- Leaf 0 is cover front/back
- Leaf 1 front is "in only seventeen..." right page
- Leaf 1 back is the next left page
- Leaf 2 front is "Player 1 & Player 2" right page
- All leaves occupy the exact same right-half slot
- Cover/back and inner leaf faces use 3D rotation only
- Static left underlay only shows the back of the currently flipped leaf or previous page
- No extra static right page duplicates Leaf 1 front

The complete fixed code was output in the `23:51` response but not applied. The next agent should inspect the actual workspace, then either:

1. Apply the complete fixed code from the `23:51` response, or
2. Reimplement the same architecture directly with equivalent code.

Do not assume the output-only code was applied.

## Important Development Decisions and Preferences

The user explicitly requested:

- Output complete updated `src/App.jsx` and `src/App.css` only in some responses, with no explanation or looping.
- Do not create a new HTML file.
- Do not change the working 3D cover flip from closed to Spread 1.
- Do not duplicate `.cover-back`.
- Do not fade opacity during flip.
- Keep interactive elements stopping propagation.
- Keep icons hidden by default behind a draggable edge handle.
- Use a single integer `flippedCount` state for deterministic leaf stack behavior.
- Use CSS transitions rather than instant state jumps.
- Use a lock during transitions to prevent rapid double-skips.
- Keep the cover front/back and inner leaf faces opaque.
- No filter/backdrop-filter on 3D ancestors.
- Remove old `.leaf-back` duplicates, `.closed-cover` hacks, backdrop-filter, and filters on 3D ancestors.
- Do not use flex rows or grids to place pages side-by-side.
- Every leaf/page must occupy exact same single-page box and be revealed via 3D rotation.

The user also explicitly said:

- "Stop patching the broken cover logic."
- "Replace the book rendering and book CSS with ONE deterministic persistent 3D leaf stack."
- "Do NOT create a new HTML file."
- "Output the complete updated src/App.jsx and src/App.css once, with no commentary."
- "Fix ONLY the spread/leaf layout" for the latest bug.

The next agent should preserve these preferences.

## Current Actual Code State vs. Latest Output-Only Code

Current actual workspace `src/App.jsx`:

- Uses `flippedCount`
- Uses `isFlipping`
- Uses a static `.half-left`
- Uses a static `.half-right`
- Uses `RightPage` static selection
- Uses `LeftPage` static selection
- Uses `.leaf-cover`
- Uses 4 `.leaf` elements
- `leaves` mapping:
  - Leaf 0 front IntroRight / back GamingLeft
  - Leaf 1 front GamingRight / back CozyLeft
  - Leaf 2 front CozyRight / back SecretLeft
  - Leaf 3 front SecretRight / back EndPage
- Leaf transform uses `flipped = index < flippedCount - 1`
- Leaf z-index uses fixed `30 - index`
- `RightPage` static page selection is the source of the extra right static page
- `fullStack` hidden span is unused

Current actual workspace `src/App.css`:

- `.half-left` / `.half-right` static halves
- `.half-right .page-right` static right page sizing
- `.leaf-cover` at left50/right slot
- `.leaf` at left50/right slot
- `.leaf-cover` open/closed transform via `.book.open/.book.closed`
- `.leaf-face` with backface/overflow
- Old `.turn-leaf`, `.open-book`, `.book-spine`, `.leaf-rotator`, `.underlay-left`, `.page-right` legacy styles remain
- Filter/backdrop-filter cleanup was partially done, but old filters remain on decorative elements and non-3D ancestors
- The user’s latest exact architecture requires removing static `.half-right` duplication and enforcing exact z-index rules

Latest output-only complete fixed code from the 23:51 response:

- Removed static `RightPage`
- Kept static left underlay
- Used `leaves.map`
- Leaf 0 cover:
  - `.leaf-cover` with cover front/back
- Inner leaves:
  - `flipped = index < flippedCount - 1`
  - z-index `10 + index` flipped / `40 - index` unflipped
- `Leaf 1` front IntroRight
- `Leaf 1` back GamingLeft
- `Leaf 2` front GamingRight
- `Leaf 2` back CozyLeft
- `Leaf 3` front CozyRight
- `Leaf 3` back SecretLeft
- `Leaf 4` front SecretRight
- `Leaf 4` back EndPage
- `maxLeaves` 5
- `flipRight` / `flipLeft`
- `isFlipping` lock
- `cover-hidden` for cover after flippedCount >1
- static `.half-right` only has EndPage at flippedCount 5
- static left page selection

That output-only code was not applied. It also still needs validation against the exact latest requirements and the actual workspace. The next agent should not blindly apply it without checking it.

## Known Current Build Status

Earlier in the conversation:

- `npm run build` succeeded after the deterministic stack patch.
- `npm run build` succeeded after the `23:35` fixes.
- The browser server was confirmed responsive.
- The browser cover click successfully opened the book at one point.
- The latest `23:51` complete fixed code was output-only and was not built/applied.
- The actual workspace current state may not match the latest output-only code.

The next agent should run:

```powershell
npm run build
```

after applying/reimplementing the latest layout fix.

The next agent should also run the app:

```powershell
npm run dev -- --host 127.0.0.1
```

and inspect `http://127.0.0.1:5173/`.

## Immediate Next Steps

1. Re-open and inspect the actual current `src/App.jsx` and `src/App.css`.
2. Confirm whether the `23:51` output-only complete fixed code was applied. It likely was not.
3. Reimplement the exact latest single-slot 3D leaf stack.
4. Remove the static `.half-right` / `RightPage` duplication.
5. Keep only a left underlay/static back page as needed.
6. Ensure every leaf occupies:
   - `position:absolute`
   - `top:0`
   - `left:50%`
   - `width:50%`
   - `height:100%`
   - `transform-origin:left center`
   - `transform-style:preserve-3d`
7. Ensure Leaf 0 cover front/back is one persistent leaf.
8. Ensure Leaf 1 front is "in only seventeen..." and is the only right page for Spread 1.
9. Ensure Leaf 1 back is the left page for Spread 2.
10. Ensure Leaf 2 front is "Player 1 & Player 2" and appears cleanly right for Spread 2.
11. Use exact z-index:
   - flipped: `10 + index`
   - unflipped: `40 - index`
12. Use exact transform:
   - flipped: `rotateY(-180deg)`
   - unflipped: `rotateY(0deg)`
13. Use CSS transition:
   - `transform 0.75s cubic-bezier(0.25,0.8,0.25,1)`
14. Keep `.book` transition:
   - `transform 0.7s cubic-bezier(0.25,0.8,0.25,1)`
15. Keep `isFlipping` lock if it is still desired, but navigation requirements now explicitly use functional `setFlippedCount` updates.
16. Stop propagation on envelope, gaming cards, polaroids.
17. Build and browser-test:
   - closed cover
   - right click 0 -> 1
   - Spread 1 shows OUR STORY left + "in only seventeen..." right
   - no Player 1 & Player 2 on Spread 1
   - right click 1 -> 2
   - Spread 2 shows correct left back + Player 1 & Player 2 right
   - left click 2 -> 1
   - left click 1 -> 0
   - cover closes smoothly
18. Do not create a new HTML file.

## Validation Checklist

After the latest fix:

- [ ] Closed cover is one opaque cover front
- [ ] Cover back "OUR STORY" appears only once
- [ ] Spread 1 left = OUR STORY
- [ ] Spread 1 right = "in only seventeen..."
- [ ] Player 1 & Player 2 is absent from Spread 1
- [ ] Spread 2 left = correct previous-page back
- [ ] Spread 2 right = Player 1 & Player 2 clean single page
- [ ] No three pages side-by-side
- [ ] No static `.half-right` duplicate right page
- [ ] No flex row/grid page placement
- [ ] All leaves in exact same right slot
- [ ] Left underlay exact left half
- [ ] Flipped/unflipped z-index exact
- [ ] Backfaces hidden/opaque
- [ ] Cover closes smoothly 1 -> 0
- [ ] Previous page flips smoothly 2 -> 1
- [ ] Rapid clicks locked
- [ ] Envelope/card/polaroid propagation stopped
- [ ] Icons remain hidden behind draggable handle
- [ ] `npm run build` succeeds
- [ ] Browser app responds at 5173

## Handoff Closing

The next agent should continue from the latest exact task, not from earlier cover-state implementations. The actual workspace currently reflects the prior deterministic stack, while the latest complete fixed code was output-only and not applied. The immediate priority is to reimplement or apply the exact single-slot persistent 3D leaf stack and browser-test Spread 1 and Spread 2.
