# ArenaC

A quiz app that teaches C and checks programming logic through short pieces of code. It runs in the browser, works offline and is available in Turkish and English.

There are 300 questions: 240 quiz questions (60 per level) and 60 debugging questions (15 per level).

## Questions

| Kind | What you do |
|---|---|
| Output | Predict what the program prints |
| Fill in | Choose the code that makes the program do its job |
| Reasoning | Work out what the code is for, or solve a logic problem |
| Debugging | Find the bug; the explanation includes the fix |

| Level | Content |
|---|---|
| Beginner | Conditions, simple loops, everyday logic |
| Intermediate | Arrays, strings, functions, nested loops |
| Advanced | Pointers, dynamic memory, recursion, basic algorithms |
| Expert | Puzzles, algorithms and longer problems |

## Modes

- Classic shows the explanation after each question. Exam shows everything at the end.
- Time attack starts with 45 seconds and adds 10 for each correct answer, up to 90. Questions go from Beginner to Expert, and one wrong answer ends the run.
- The daily challenge has 10 questions and counts once all of them are answered.
- Wrong answers and starred questions can be practised separately.

The app also has 20 badges, several local profiles, JSON backup, a PNG score card and a C reference page.

## Running it

No build step is needed.

```bash
git clone https://github.com/tommyvercetti89/arenac.git
cd arenac
python3 -m http.server 8000
```

Open `http://localhost:8000`. Opening `index.html` directly also works, but without offline support.

## Adding or changing a question

Questions live in `builder/bank/`. The helpers are described in `builder/bank/dsl.js`. Always write the correct option first; the build shuffles the options, and the app shuffles them again in every game.

```bash
node builder/build_all.js         # writes questions.js, debug_questions.js, their JSON copies and the cache version in sw.js
python3 tools/verify_answers.py   # needs gcc or clang
node builder/verify.js
node builder/verify_pwa.js
```

Do not edit `questions.js` or `debug_questions.js` by hand, because the next build overwrites them. Run the build after changing `app.js`, `style.css` or `index.html` too, so that installed copies pick up the new version.

`tools/verify_answers.py` compiles 290 of the 300 questions and compares the real output with the marked answer. For debugging questions it also runs the fixed version. The other 10 are reasoning questions with nothing to run; the script lists them so that a person can read them.

GitHub Actions runs the same checks on every push and pull request (`.github/workflows/verify.yml`).

## Files

```
index.html, style.css, app.js   the app
questions.js, debug_questions.js   generated question data
sw.js, manifest.webmanifest     offline support and installation
fonts/                          Archivo, JetBrains Mono, Manrope (SIL Open Font License)
builder/bank/                   question sources
builder/legacy/                 old one-off scripts, no longer used
tools/verify_answers.py         answer checker
```

---

## Deployment to GitHub Pages

To host ArenaC freely using GitHub Pages:

1. Push this repository to your GitHub account (`tommyvercetti89/arenac`).
2. Navigate to **Settings** > **Pages** in the repository navigation.
3. Under **Build and deployment** > **Source**, select **Deploy from a branch**.
4. Set the branch to `main` and the folder to `/ (root)`.
5. Click **Save**.
6. Your application will be live at `https://tommyvercetti89.github.io/arenac/`.

---

## Security & Privacy

- ArenaC sends no personal data or usage analytics anywhere.
- The Content Security Policy only allows files from the app itself. Fonts are included in the repository, so the page contacts no other host.
- Profiles, settings and progress stay in the browser's local storage. Imported backup files are checked field by field.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for complete details.

