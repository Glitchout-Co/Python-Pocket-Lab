# Python Pocket Lab

Interactive Python dictionary and practical learning application by Glitchout-Co.

**Version 0.7.5 — Code Lab drafts**

A mobile-friendly static web app for learning Python at your own pace. No account or backend required.

## Features

- 158 searchable dictionary entries: keywords, soft keywords, built-ins, standard-library modules and functions, methods, naming conventions, abbreviations and other concepts. Search by shorthand or full meaning.
- Quick Define: tap curated underlined terms in definitions, analogies and usage notes; related example terms open a nested definition panel with Back and Close. Works offline and retains dictionary state.
- Troubleshooting lab: six-step debugging method, annotated traceback, 18 searchable error and logic guides with broken/fixed snippets and expected output, direct lookup from Code lab, environment checks and Quick Define.
- Everyday computer comparisons in 67 reference entries and 10 troubleshooting guides, with limits of each analogy and a File Explorer/Python indentation comparison. Also available in Quick Define and search.
- Plain English / Technical explanation style: alternate wording for all 158 dictionary definitions and all 18 troubleshooting guides, including Quick Define. Defaults to Plain English; preference is saved locally. Code, error names and original technical notes stay intact.
- Python 3.13 and 3.15 reference modes and comparison.
- 51 puzzles (50 in Python 3.13 mode), across debugging, building functions, project challenges, output prediction, missing code, optimisation, explanations and 30 multiple-choice questions (10 per difficulty, including select-all-that-apply).
- Quick Define in all puzzles: tap supported terms in questions or curated related terms, and return without losing the current answer or consuming attempts. Multiple-choice questions use shuffled options and no Python runtime.
- Mixed beginner, intermediate and advanced difficulty; filter by topic, project and puzzle type or choose a random challenge.
- Local bookmarks and progress, optional code runner, and two levels of hints. Three hint requests or three incorrect submissions fail the current attempt and reveal the reference; success also unlocks the reference. The counters are independent and persist locally. Reset answer retains counters; Retry puzzle starts a new attempt immediately after completion, or after a fixed 30-minute per-puzzle cooldown following failure. Cooldowns persist locally across refreshes and app closures; reference review and other puzzles remain available. Failed attempts recorded before this update have no retrospective cooldown. This is a learning safeguard, not a tamper-proof system. Explanation puzzles use honest self-review, not automatic grading. Empty submissions and runtime/inconclusive failures do not consume attempts. Previous completions remain recorded.
- Native code editor for code puzzles and Code Lab: scroll-synchronised line numbers, current line and column, four-space Tab/Shift+Tab and touch indent/outdent controls, automatic indentation after Python block headers and indentation-aware Backspace. Escape then Tab exits the editor. Text predictions and explanations retain ordinary input. No added dependencies.
- Code Lab has a **Why this indent?** helper and one manual draft slot. Use **Save Draft** before leaving or refreshing and **Load Draft** to restore it. Drafts stay in the same browser or installed web app, do not sync, and are not part of puzzle progress.
- Glitchout-Co charcoal/blue design, system/dark/light theme selection, responsive navigation and learning overview.
- One-second stepped cyan/magenta distortion with displaced horizontal fragments on button and expandable-card activation; respects system reduced-motion settings.

- Tap the Glitchout-Co header emblem to refresh and request the latest published app directly. Offline fallback retains the cached copy; saved progress and preferences are not cleared. Unfinished edits may require confirmation before refreshing.

## Run locally

Open `index.html` in a desktop browser for the dictionary. For reliable service worker and web app installation support, use HTTPS hosting or localhost. For local development, run `python -m http.server 8000` from this folder and visit http://localhost:8000/.

## Publish using GitHub Pages

1. In this repository, open Settings > Pages.
2. Under Build and deployment select Deploy from a branch.
3. Select `Master` and `/ (root)`, then Save.
4. Open the published URL reported by GitHub.
5. On iPhone, use Safari > Share > Add to Home Screen; enable Open as Web App if offered. If an existing home-screen installation retains an older icon, iOS may require reinstalling the shortcut; avoid clearing website data if you want to preserve locally saved progress. On Android use Chrome's install/add to home screen option.

The dictionary, bookmarks, progress and non-execution puzzles work offline once the service worker has cached the hosted files. Online execution uses Pyodide (Python 3.14), not the selected reference version. Python 3.15-only syntax is reference-only; 3.15 material may change before or between releases. Internet access is needed to fetch the runtime, and offline runtime caching is not guaranteed. The Python runner uses a same-origin module worker with the official Pyodide ES module. Runtime failures do not consume puzzle attempts. The worker has a timeout and does not support interactive stdin or desktop GUI packages. Tests are illustrative, not exhaustive; optimisation tests usually check behaviour rather than complexity. Progress is saved locally when browser storage is available. Never enter secrets or run untrusted code.

## References and rights

- [Python 3.13 language reference](https://docs.python.org/3.13/reference/lexical_analysis.html)
- [Python 3.15 language reference](https://docs.python.org/3.15/reference/lexical_analysis.html)
- [Python 3.15 changes](https://docs.python.org/3.15/whatsnew/3.15.html)
- [Pyodide](https://pyodide.org/)
- [Third-party notices](THIRD_PARTY_NOTICES.md) and [disclaimer](DISCLAIMER.md)

No open-source licence has been selected for the original application. Third-party components retain their own licences. Public availability does not itself grant unrestricted reuse rights; GitHub's terms also apply.

See [CHANGELOG.md](CHANGELOG.md) for version history.
