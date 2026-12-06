# Changelog

## 0.7.5 — Code Lab drafts

- Added one manually saved local draft in Code Lab with a last-saved timestamp. Replacing a draft or loading over unsaved edits asks first. Drafts are never loaded automatically or synced.
- Updated offline cache and README. Puzzle data and progress are unchanged.

## 0.7.4 — Indentation help

- Added an on-demand **Why this indent?** card in Code Lab. It explains the cursor line, including block boundaries, missing colons, and continued statements. It does not edit code or appear in puzzles.
- Updated offline cache.

## 0.7.3 — Code editor

- Added a lightweight VS Code-inspired native editor to Code Lab and code puzzles: line numbers, current line and column, four-space indentation, auto-indent on Enter after block headers, indentation-aware Backspace, Tab/Shift+Tab and mobile indent/outdent buttons.
- Preserves ordinary inputs for predictions/explanations and hides the editor for multiple choice. Respects failed/completed puzzle read-only state. Dictionary and troubleshooting examples update the gutter when loaded.
- No new dependencies or changes to puzzle data, execution or progress. Updated offline cache.

## 0.7.2 — Puzzle retry cooldown

- New failed attempts receive a fixed 30-minute per-puzzle retry lockout, saved as an absolute expiry timestamp. Reference solutions and other puzzles remain available.
- Added live countdown, retry control guard and cooldown labels in the puzzle list. Random challenges skip locked puzzles. Expiry enables retry without resetting the failed attempt until the learner explicitly retries.
- Existing failures without an expiry remain retryable; existing progress, questions and runtime unchanged. Updated offline cache.

## 0.7.1 — Python runtime compatibility

- Replaced the unsupported classic worker with a same-origin module worker using Pyodide 314.0.8's ES module entry point. Applies to all code puzzles and the Code lab.
- Runtime and JavaScript failures do not consume puzzle attempts; failed runtime workers are recreated on retry. Improved troubleshooting feedback.
- All 14 reference solutions and three executable typed predictions passed local Python checks. Puzzle data, progress and bookmarks unchanged. Updated offline cache.

## 0.7.0 — Multiple choice and puzzle Quick Define

- Added 30 questions (10 per difficulty) with four shuffled options, single-answer and select-all-that-apply support, two hints and explanations. All 21 previous puzzles retain their original order and progress keys.
- Integrated existing Quick Define into all 51 puzzles: inline question links and curated related terms, with Plain English/Technical wording and no attempt penalty.
- New questions use the existing three-hint/three-incorrect-attempt rules without the Python runtime. Updated offline cache.

## 0.6.2 — Puzzle attempts

- Locked reference solutions until success or failure; the third hint request or third incorrect answer fails the current attempt and automatically reveals the reference.
- Added two distinct guidance levels, independent counters, persistent latest-attempt status and retry controls. Resetting an active answer does not reset counters; past completions remain recorded.
- Explanation puzzles use non-answer-revealing self-review criteria. Empty answers, runtime-loading failures and stopped/timed-out executions do not consume attempts.
- Updated offline cache; existing puzzle content, dictionary and progress keys preserved.

## 0.6.1 — Manual refresh

- Header emblem now acts as an accessible refresh button with a visible hint and status message.
- Manual navigation requests a fresh network copy with a one-use URL marker; the service worker falls back to cached HTML if the network fails and checks for worker updates.
- Blocks refresh during execution, warns about unfinished code or puzzle answers and preserves local progress/preferences. Existing learning data unchanged.
- Updated offline cache.

## 0.6.0 — Explanation style

- Added Plain English alternatives for all 158 dictionary definitions and all 18 troubleshooting guides (meaning, cause and diagnostic advice).
- Added persistent Explanation style selectors in the main settings and Quick Define; default Plain English, technical mode always available.
- Both wordings searchable; switching updates text in place without collapsing open entries or resetting filters. Original definitions, code examples, analogies, puzzles and storage preserved.
- Updated offline cache.

## 0.5.1 — Everyday computer comparisons

- Added familiar computer analogies to 67 dictionary entries and 10 troubleshooting guides, without replacing project-based examples.
- Added side-by-side File Explorer and Python indentation illustration (stacked on narrow screens).
- Explain where each analogy ends; comparisons are searchable and appear in Quick Define. Existing dictionary terms, puzzles and storage keys preserved.
- Updated offline cache.

## 0.5.0 — Troubleshooting lab

- Fourth navigation section with a six-step debugging method and annotated traceback.
- 18 searchable guides for syntax, exceptions and logical errors, broken examples, optional fixes and expected output.
- Integrated Quick Define and Code lab, including exception detection from runner output and confirmation before replacing current code.
- Environment and browser runtime troubleshooting. Updated offline cache; dictionary, puzzles and progress unchanged.

## 0.4.1 — interconnected Quick Define

- Added 53 foundational concepts; 158 dictionary entries total.
- Underlined links in definitions, analogies and notes; related terms under code examples.
- Nested quick definitions with Back and Close; original dictionary state retained, selected reference version respected.
- Existing puzzles and saved progress preserved; offline cache updated.

## 0.4.0 — programming vocabulary expansion

- Added 46 entries covering standard-library functions and modules, methods, built-ins, common short names and programming abbreviations.
- Display full meanings (e.g. sqrt = square root, kwargs = keyword arguments) in dictionary cards; search by abbreviated or full names, prioritising exact matches.
- Expanded entry-type filters; preserved all existing entry names, puzzles and progress storage.
- Updated the offline cache and documentation.

## 0.3.4 — official Glitchout-Co app icon

- Replaced the old Py home-screen icon with the supplied Glitchout-Co emblem, retaining the original artwork and motto in optimised PNG renditions.
- Added a dedicated 180px Apple touch icon, 192px and 512px web app icons, and a browser favicon.
- Versioned icon filenames and updated the offline cache. Existing dictionary, puzzle content, application logic and progress keys unchanged.

## 0.3.3 — extended glitch animation

- Replaced the 220 ms button pulse with a one-second stepped digital distortion, featuring displaced horizontal bands, stronger chromatic separation and a final fade.
- Underlying actions remain immediate; existing keyboard, touch, mouse and reduced-motion handling is unchanged.
- Updated offline cache; dictionary, puzzles and application logic unchanged.

## 0.3.2 — Glitchout interaction feedback

- Added a 220 ms cyan/magenta RGB-split effect on button and expandable-card activation, including dynamically generated controls.
- Feedback works through mouse, touch and keyboard click activation without delaying the underlying action; disabled controls and reduced-motion preferences are respected.
- Updated offline cache version. No changes to dictionary entries, puzzle data, code runner or saved progress keys.

## 0.3.1 — official organisation logo

- Replaced the generic code-bracket emblem with the supplied Glitchout-Co logo, resized for the header without redesigning the original artwork.
- Added restrained cyan and magenta header accents; retained the Pocket Lab app icon and existing interface.
- Cached the local logo for offline use. No changes to learning content, application logic or local progress storage.

## 0.3 — Glitchout-Co visual refresh

- Charcoal and electric-blue visual identity with violet accents and an original code-bracket brand mark.
- Responsive header, sticky section navigation, improved search and puzzle filters, and refined code panels.
- System, dark and light theme controls with local preference storage.
- Learning overview, puzzle progress bar and difficulty labels.
- Preserved all dictionary entries, puzzle content, reference versions, and existing bookmark/progress storage keys.
- Updated the manifest colours and offline cache version.

## 0.2 — initial repository version

- 59 searchable reference entries with Python 3.13 and 3.15 comparison.
- 21 puzzles across seven types and three mixed difficulty levels.
- Type, difficulty and project filters; random challenge picker.
- Self-reviewed explanation questions and behaviour-tested coding exercises.
- Web app manifest, home-screen icons, service worker and installation instructions.
- Independent-project disclaimer and third-party notices.

## 0.1 — initial local prototype

- Searchable Python dictionary, nine puzzles, saved entries, progress and optional in-browser code execution.
