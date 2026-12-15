# Goal Rush: build log

Soccer/obby-style learning game for Aayam (2nd grade). Single-file PWA, no build step. Content comes from his worksheet photos and Seesaw feed, tracked in the Claude Doc "Aayam 2nd grade learning library" (mirrored in `docs/learning-library.md`).

Last updated: 2026-12-15. Current version: v8 (`sw.js` VERSION `goalrush-v8`). Commit `bbfb276` is v7, the first commit on `main`. Not pushed: no remote yet.

## 1. Inputs

- 146 HEIC worksheet photos (IMG_8333 to IMG_8479) plus one video, all read.
- Seesaw feed read through Chrome (read-only). Not read: the Messages tab (deliberately skipped), carousel pages beyond page 1 (load blank), and the archived Kinder and 1st-grade classes.
- Gmail searched for Audubon Elementary and teacher learning material. No school science newsletter exists; the only science-like mail is the user's own AI/tech newsletters.
- Aayam "loves Roblox, Soccer. He is good with games", so the game is a soccer obby: each question is a gate, each run ends with a penalty kick.

## 2. Timeline

| Ver | What changed |
|---|---|
| v1 | Original Goal Rush: worlds (Math, Reading), first generators, coins, goals, ball locker, simple parent view, offline PWA (cache-first `sw.js`, manifest, icons, local woff2 fonts). |
| v2 | Full run over photos and Seesaw. 12 new generators: sub, tenmore, blocks, regroup, cmp, order, nonsense, cm, picto, clock, share (plus SVG helpers). |
| v3 | Categories per skill (Math / Reading) and revamped parent view with per-skill progress across runs. |
| v4 | Skill tree: Subject cards outside, skills inside, question types hidden from the child. Soft lock. Optional ⚡ Challenge (8 gates, 3 coins per first-try gate). Add3 and sub3 added. |
| v5 | Science subject: 5 skills, about 27 questions each plus 8 challenge each. |
| v6 | 30 animated SVG scenes for Science, picture word problems (dots and bar models), tap to replay. |
| v7 | No-repeat logic, retry fix, bigger banks, rewritten Reading generators. |
| v8 | Finales: a random mystery bonus round (Aim and power, Target practice, Free kick) replaces the pick-a-corner penalty. Star payoff and Golden ball. |

## 3. Structure (v7)

- Subject → Skill → question types. The child sees "Math problem" and "Addition", never the type.
- `TREE` = {Math, Reading, Science} → skills `{id, name, icon, blurb, types, ch, n?}`. `CAT[type]`, `SKILL_BY_ID` and `runSpec(id, ch)` derive from it. Mix runs use id `mix_<Subject>`.
- `GEN[type](level 1-3)` returns `{prompt, big, visual, choices, answer, hint, ...}`.
- Run: 10 gates (or the skill's `n`, 6 or 8 for thin skills), then a penalty kick that always scores. A first-try miss re-queues that type about 3 gates later.
- Levels: a type goes up at 80% or more first-try (minimum 2 attempts) and down below 50%.
- Stars per skill: 3 stars at 90% or more first-try, 2 stars at 70% or more.
- ⚡ Challenge: harder `c_*` generators, 3 coins per first-try gate and 8 for the goal, no level changes, stars stored as `ch_<skillId>`.
- Soft lock: a "Best after <previous skill>" tag when the previous skill has 0 stars. Nothing is blocked.

Skill order (approved by the user: "Perfect on Order"):
- **Math:** Addition, Subtraction, Place value, Comparing numbers, Money, Time, Measurement, Data and graphs, Fractions, Word problems.
- **Reading:** Phonics, Word endings, Heart words, Sentences.
- **Science:** Force and motion, Sound, Matter, Living things, Earth and sky.

## 3b. Finales (v8)

- After the 10 gates a "Mystery kick" reveal picks one of three bonus rounds at random, never the same one twice in a row (`save.lastFin`). Nobody can lose: every finale scores.
- **Aim and power:** a crosshair sweeps the goal; tap LOCK, then stop a moving line in the green zone. Perfect power +2 coins, good +1.
- **Target practice:** 12 seconds, tap targets that pop up in the goal. +1 coin per hit, up to 5.
- **Free kick:** swipe up from the ball to bend it over a wall of four defenders. Top corner +2, nice bend +1. "Just kick it" button for easy play.
- Payoff: goal coins = base (3, or 8 in a Challenge) × stars (1 to 3) + finale bonus. The star multiplier is shown before the finale.
- Golden ball: unlocks after 3 three-star finales (`save.hat`). It is not bought with coins.
- Code: `penalty()` (mystery), `finAim`, `finTargets`, `finFree`, `endFinale`, `loopRAF`; `finish()` now guards with `r.done`.
- Tested in Chromium with Playwright: each finale ends on the result screen, coins match the formula, no page errors, no back-to-back repeats over 12 runs, Golden unlocks on the third Hat trick. Touch/swipe not tested on a real phone.

## 4. Design decisions

- Skills (not "worlds") are the unit; Subjects are the outer cards. Addition first, later skills assume earlier ones.
- Question types hidden from Aayam on purpose; only the parent view shows them.
- Soft lock, not a hard lock, so he is never stuck.
- The Challenge level is optional and worth more points. Its content was informed by comparing curricula (section 5).
- Every question gets a picture or animation where one helps: blocks, clocks, share circles, tally charts, dots and bar models, 30 science scenes.
- Parent view: tabs per subject, "Doing well / Needs practice", per-type rows (level dots, tries, first-try %, trend, last 5 runs), recent misses, recent runs. Data stays on the device (`localStorage` key `goalrush.v1`, log capped at 150 runs).

## 5. Curriculum comparison (research)

- **Texas TEKS grade 2:** base-10 place value comparisons, add and subtract within 1,000, foundations of multiplication.
- **Singapore P2:** numbers to 1,000, add and subtract within 1,000 with bar-model two-step word problems, tables of 2, 5 and 10, fractions of a whole, money, time.
- **England Year 3:** 3-digit column add and subtract, tables of 3, 4 and 8, fractions, tally, pictograms and bar charts.
- My assessment: math is strong and Texas-aligned; reading is rigorous; gaps are multiplication, fractions, measurement, time and science. These informed the ⚡ Challenge generators.

## 6. Why questions repeated, and the fix (v7)

Cause: small banks, no already-asked check, and a retry that reused the same question.
Fix: `fresh(type)` regenerates until the question is not already in this run (hard rule, up to 60 tries) and, softly, not among the last 24 seen for that type (`save.seenq`). Retry now asks a new question. Banks enlarged. In-run duplicate key includes plain prompt, big text, answer and a visual hash.

## 7. Testing

- Fuzz: 60 generator types, 3000 runs each at levels 1 to 3, 0 bad items (answer present in choices, no duplicate choices, no negative, NaN or undefined values).
- No-repeat test: 30 runs per skill and challenge; one in-run duplicate (Measurement, small pool).
- Playwright playthrough of all subjects (right and wrong answers, challenge, mix, parent view): no page errors. Migration from an old-format save worked.
- Visual checks of home, skill list, challenge, parent view, science scene and bar-model cards.
- Offline test passed at v2. **Not re-run on v3 to v7.**
- Thin pools: skip (6 distinct at L1), ruler and cm (5 at L1), share (about 10 to 12), c_igh (11), c_endy (9).
- Fuzz scripts read `index.html` at creation, so regenerate them after each edit.

## 8. Known issues and unverified

- Science: only Force and motion and Sound come from Aayam's real class (Seesaw). Matter, Living things and Earth and sky follow general TEKS grade-2 topics and are not checked against his class.
- The published Claude artifact is online-only. The service worker works only over http(s) or localhost, not `file://`.
- The Claude Doc's Skills map, Math, Reading and Seesaw tables lag the game (updated alongside this log).

## 9. Open items

- Push to GitHub: no remote yet; `gh` is not installed on the device and Chrome was not signed in. Plan: `gh repo create aayams-stadium --private --source=. --push`.
- Hosting choice (GitHub Pages vs iOS wrapper) and which devices Aayam uses.
- Re-run the offline test on the latest version.
- Expand thin pools; verify Science against real class material as it arrives.
- More photos and Seesaw screenshots will arrive through the year; new class work becomes new skills or challenges.
- Git identity on the folder was unset; the v7 commit used fallback name and email.

## 9b. v9 release (Dec 2026)
- Built from 113 photos (second batch). All phases of `docs/update-plan-v9.md` except the items listed under Next work in CLAUDE.md.
- Fuzzed all types 3000 runs per level: answer in choices, no duplicates, no negative or NaN. Played 4 gates of every skill and Challenge in the browser with no errors.
- Offline test could not be run in the in-app browser (no service workers). Run it on a real browser before use.

## 10. Process rules

- Fuzz every generator after changes.
- Bump `sw.js` VERSION on every release.
- Keep the Doc and this folder in sync with the game.
- Seesaw: read-only; do not open Messages.
