# Project context

- Charadas is a Spanish-language, static word-and-charades game.
- The editable GitHub Pages app is in `docs/`; GitHub Pages publishes that directory.
- `docs/game.js` builds the home screen and gameplay; `docs/style.css` contains its styles.
- The current app version is **v1.0**. Keep the README, page title, and home-screen label in sync when changing it.
- `Charadas-offline.html` is a standalone offline copy. It embeds its own app code and must be updated separately from `docs/`.
- There is no build system or test suite. For UI changes, check the app in a browser at desktop and mobile sizes.
- Keep player-facing text in Spanish and preserve offline functionality.
