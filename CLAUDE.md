# Goal Rush (Aayam's Stadium)

A soccer plus obby-style learning game for Aayam, a 2nd grader (Audubon Elementary, Magnolia ISD). The player clears 10 gates by answering math and reading questions, then takes a penalty kick. It must work with no internet.

## Source of truth for content
`docs/learning-library.md` is an export of the living Claude Doc "Aayam 2nd grade learning library". It lists every skill in Aayam's real classwork (worksheets and Seesaw), with example items and a ranked backlog. Read it before adding or changing any question type. Use its numbers and word lists as seeds. Do not copy the teacher's passages; write original ones.

The Claude Doc is the master. If it is updated, re-export it over this file.

## Stack and rules
- Static site, no build step, no framework, no npm dependencies. Plain HTML, CSS and JS.
- `index.html` holds the whole game (CSS, JS and markup in one file). Keep it that way unless it becomes unmanageable.
- Everything must load from local files. Never add a CDN, Google Fonts link, analytics or any network call.
- Fonts are local in `fonts/` (Bungee, Lexend 400/600/800).
- Offline support: `sw.js` is a cache-first service worker and `manifest.webmanifest` makes it installable. Whenever any cached file changes or a file is added, add it to `FILES` in `sw.js` and bump `VERSION`, or devices keep the old copy.
- Progress is stored in `localStorage` under the key `goalrush.v1`. Changing the save shape needs a migration, so Aayam does not lose coins or levels.
- Layout is mobile-first (about 430px wide), touch-first, with large tap targets.

## How the game works (index.html)
- `GEN`: generators, one per skill. Each takes a level 1 to 3 and returns `{prompt, big, visual, choices, answer, hint, ...}`.
- `SKILLS` maps ids to names. `WORLDS` defines four worlds (Number Pitch, Place Value Park, Word Arena, Real-Life Stadium). `BALLS` defines six unlockable balls.
- A run is 10 gates plus a penalty kick that always scores. A wrong answer re-queues that skill about 3 gates later. A skill levels up at 80% or more first-try accuracy (minimum 2 attempts) and down below 50%.
- The parent view shows per-skill accuracy and level.

## Testing a generator change
Every generator must satisfy: the answer is among the choices, there are no duplicate choices, and there are no negative, NaN or undefined choices. Fuzz each skill at each level at least 2000 times. Past bugs: `expand` level 3 looped forever on numbers like 111, and `add` level 1 produced negative choices.

## Testing offline
Serve the folder over http (`python3 -m http.server 8080`), open it once, then stop the server and reload. The game and fonts must still load. Service workers only run on http(s) or localhost, not file://.

## Structure (v7, Dec 2026)
Subject → Skill → question types (hidden from the child).
- `TREE` defines subjects (Math, Reading, Science), their skills (Addition, Subtraction, Place value, ...), the question types in each (`types`), and the Challenge types (`ch`). Skills are ordered by prerequisite with a soft lock (a "Best after X" tag, never blocking).
- `GEN[type](level)` returns `{prompt, big, visual, choices, answer, hint}`. `CAT[type] = [subject, skill name]` is derived from `TREE`.
- Each skill card has Play (10 or fewer gates) and a ⚡ Challenge (8 gates, 3 coins each, no level changes). "Mix it up" per subject.
- Stars are saved per skill (`save.stars[skillId]`, `ch_<id>` for challenges). Levels are per question type (`save.lv`). `save.log` keeps run history (capped at 150) and `save.seenq` the recent questions per type.
- `fresh(type)` guarantees no repeated question within a run and avoids the last 24 seen.
- Science questions come from the `SCI` / `SCIC` banks (`[level, question, answer, wrongs, hint]`). `SCENE_MAP` matches a question's text to an animated SVG scene in `SC` (SMIL, no network). Word problems use circle and bar-model pictures.
- Parent view: tabs per subject, doing well and needs practice, per-type level, first-try %, trend and last 5 runs, recent misses and runs.

## Rules
- Fuzz every generator after changes (3000 runs per type per level: answer in choices, no duplicate choices, no negative or NaN). A distinct-question count per type keeps pools from being too small.
- Bump `VERSION` in `sw.js` on every release.
- Science content currently matches only force and motion and sound from his class (Seesaw); other science skills follow general 2nd grade (TEKS) topics. Replace with class material as it arrives.

## v9 (Dec 2026): from the second photo batch
- sw VERSION is `goalrush-v9`. Plan and photo findings: `docs/update-plan-v9.md`.
- Measurement: `unit`, `unitwhich`, `mstory`, `path`, `tiles`, `cmpunit`, `tool`, Challenge `c_unitmix`. Choices are strings like "5 in"; the wrong-unit foil carries a specific hint through `it.why[choice]`. Each unit slip is counted in `save.slips` (shown in the parent view).
- Number lines (`s_nl`): `nlread`, `nlfill`, `nlwhich`, `ba`, Challenge `c_nlmix`. `skipx` (missing number, steps 2 to 100) lives in Place value.
- Addition and subtraction: `add3d`, `sub3d` (real regrouping), `domino`, `plus9`, `twin`, `eqm`.
- Compare and place value: `cmpw`, `ordw`, `digval`, `expand4`.
- Word problems, time, money, data: `storyx`, `timelater`, `timeword`, `coinmake`, `change5`, `tally`.
- Science: new Weather skill (`SCI.weather`). Reading: `passage`, `textfeat` (new skills), `vteam`, `softcg` (in Phonics).
- Generators may return `why:{choice:message}` for a targeted wrong-answer message.

## Next work, in order
1. New class material: read new photos and Seesaw posts, add to `docs/learning-library.md`, then add or adjust skills.
2. Not built yet from the v9 plan: Sprint ("beat your own time" fluency mode), parent fluency log, grid-puzzle finale, A/B/C test-style letters, `rulerwho` (teacher's intended answer unknown), "select TWO" answers, set-the-clock-hands.
3. Multiplication facts (2, 3, 4, 5, 10) and 3-term sums.
4. More scenes for Reading vocabulary and for Science questions without one. Thin pools: passage (about 8 to 11 items), textfeat, tally, plus9, twin.
5. Hosting decision (GitHub Pages or an iOS wrapper) and which devices Aayam uses. Offline test still needs a real browser (the in-app pane cannot register service workers).

The full backlog is in `docs/learning-library.md`.

## Style
Palette: navy, grass green, lamp yellow, orange. Keep the tone playful and encouraging, with no timers that punish and no shaming for wrong answers. The audience is a 7-year-old, so keep reading load low and use pictures where possible.


## Pet Kicko (v12: treehouse world after Champion; coins and balls removed in v11)
- Finishing a game calls `penalty()` → `petFeed(r)`: Kicko eats 1 food (Challenge 2), `save.goals++` counts games. Never a loss. Kids see "games", not "cards".
- No coins, no ball locker, no Golden ball. Old `coins`, `ball`, `hat` fields stay in saves but nothing reads them. Run header shows "Right N" (first-try count).
- `save.pet={food,toys,worn,fed,seenGuide,v}`. `petFix()` migrates (v11 maps old food scale 5/20/50/100 to the matching stage). Stages by `PET_AT=[2,6,14,30]`: Egg, Baby, Kid, Teen, Champion.
- `petSVG(stage,worn,hungry,size)`, `appleSVG`, `petBar` (one block per game until next stage), `petGoal` ("Play N more games to hatch me!").
- 3 stars on a skill gives that skill's item (`TOYS`, emoji for now); tap to wear on home. Hungry after 24h, never sad.
- `petGuide()` is the tap-to-learn overlay (? button, X close, tap outside; auto-shows once).
- After Champion, games give building pieces (`save.world={pieces,spots}`, `worldFix()`), not food. 5 spots (`WSPOTS`: house, garden, swing, slide, goal), 3 levels each, costs `WCOST=[2,3,4]`. `petFeed` branches to `worldFeed` when `res.world`; `worldPanel` is the pick-a-spot UI (with Surprise me), `worldScreen` is reachable from the home pet panel ("Treehouse" button). `worldSVG`/`spotSVG` draw the scene (inline SVG, SMIL). `petBar`/`petGoal` switch to `worldBar`/`worldGoal` at Champion.
- Not built: unlocking spots through skills, moving pieces.
- sw VERSION is `goalrush-v15`.

## Bosses and played marker (v14)
- "Mix it up" was removed. Each skill card shows a green check when played (`save.stars[id]>0`) or a NEW tag when not.
- The old Challenge is now a boss fight: `BOSS_NAMES`, `bossSVG(id,size)` (one body, recolored and varied by `hashId`), `bossBar`, `bossHit`/`bossFx`. Same 8 gates and `ch_<id>` stars; first-try answers hit the boss, wrong answers only make him taunt. Never a loss.
- 3 stars on a Play game with no boss win yet shows "A boss appears!" on the result screen (`#fightb`).
- 3-star boss win: `save.bosses[skillId]=1` (first time gives +1 `save.world.pieces`), and the boss stands in Kicko's treehouse as a friend (extra rows added in `worldSVG`).

## Kicko growth visibility (v15)
- Each stage has its own art in `petSVG(st,worn,hungry,size,prog)`: Baby (chubby, big eyes, curl), Kid (arms, 3 spikes), Teen (tail, belly stripes, 5 spikes), Champion (cape, jersey, crown). The egg cracks from 50% progress.
- `petProg(food)` (0 to 1 within a stage) makes Kicko a little bigger after every game, with a pop animation after each feed.
- `evolveScene(from,to,cb)` is a full-screen hatch/evolve moment (shake, glow, flash, banner, before/after, Awesome! button).
