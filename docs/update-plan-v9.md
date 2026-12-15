# Goal Rush v9+ update plan (photo batch 2: IMG_8485 to IMG_8597)

Written Dec 15, 2026. Source: **113 worksheet photos** in `images/` (all read). Checked against the v8 generators in `index.html` (`GEN`, `CH`, `TREE`, `SCI`).

## 0. About the images folder

- First look: 93 files were 135-byte stubs. The export has since finished, so all 113 files (`IMG_8485` to `IMG_8597`, HEIC) are real photos. Nothing is missing.
- The photos show Aayam's name and handwriting. Keep `images/` out of git and anything hosted: add `images/` and `.DS_Store` to `.gitignore`. (They are about 200 MB of HEIC.)
- Dates on the sheets run Oct 29 to Dec 4, 2026. Sources: Region 4 ESC sheets, Bluebonnet Learning K-5 Math (headers 2•2, 2•3, 2•7, 2•8), Accelerate Learning (TEKS 2.9, 2.10), a Region 4 "Communicating about Mathematics" box on most pages, a school unit test, and teacher freebies.

## 1. What the 113 photos contain

| Theme | Photos | Worksheets | Already in the game? |
| --- | --- | --- | --- |
| **Measurement with units** | 8490, 8493, 8494, 8501 to 8505, 8508, 8515 to 8518, 8550s, 8553, 8556 to 8563, 8590s (8595) | Ruler "who is correct", inch tiles and cm cubes, comparing units (red rods vs purple), estimate vs actual, nearest inch, snail path (23 cm), tool choice, the 8-question test | Partly. `ruler`, `cm` read one fixed unit. No tile iteration, no unit choice, no path |
| **Number lines** | 8507, 8514, 8566, 8524, 8506, 8551, 8552, 8540 to 8542 | Distance from A to B on lines with scales 1, 2, 5, 10, 25, 100; place 350 or 915 on a line; "Name that Point"; open-line jumps (-7, -50); pick the number-line model for a story | **No.** No number-line generator at all |
| **Compare and order** | 8485, 8499, 8500, 8510, 8511, 8513, 8564, 8568 to 8572, 8577, 8578, 8590 | Generate a number (greater, less, between), alligator `< > =`, compare in words, compare to 1,200, 12 hundreds vs 12 tens, 42 tens vs 390, order by blocks and charts, Roll and Compare (4 digits) | Partly. `cmp`, `order` stop at 3 digits and plain digits |
| **Place value and forms** | 8486, 8491, 8530 to 8537, 8548, 8573, 8576, 8579, 8580 | Unit test: word form, digit-value clues, "select TWO" expressions for blocks (including a 1,000 cube), 10 ones = 1 ten, base-ten to 1,200, 10 more or less | Built. Gaps: "select two", thousands, clue puzzles |
| **Skip counting and patterns** | 8567, 8574, 8583, 8579 to 8580 (Before/Between/After sprints) | Fill the chain by 6, 7, 8, 9, 12, 17, forward and backward; before, between and after to 200 | Partly. `skip` uses only steps 5, 10, 100 |
| **Add and subtract within 100** | 8489, 8506, 8519, 8520, 8497, 8498, 8512, 8557 to 8558, 8567, 8575, 8591 to 8592 | Gift colour-by-answer, Fast Facts, Missing Number (8+?, 9+?, 10+?), True or False, Roll it and Add it, Domino Math (two dice halves + a number), Bluebonnet sprints (sums to 10 with teens, subtraction in the teens) | Mostly. No +10/+8/+9 focus, no domino |
| **3- and 4-digit add and subtract** | 8519, 8520, 8596, 8597 | Daily Math (79+64, 130-58, 612+289, **1,000-375, 2,450+1,380, 3,200-1,450, 1,236+764**) with place-value drawings; Turkey code craft (356+468, 542+399 ...) | **No.** `add3` and `sub3` only add a one-digit, tens or hundreds number; no real regrouping |
| **Word problems** | 8492, 8506, 8550, 8551, 8541 | Draw H/T/O, label Join or PPW, open number line jumps, 2-digit stories | Partly. `story` solves; no "what kind of story" and no number-line model |
| **Time** | 8504, 8522, 8523, 8528, 8529 | Analog and digital to 5 minutes, "draw the minute hand", digital 7-segment recording sheet, match analog to digital, skip count by 5 | Partly. `clock` reads analog only |
| **Money** | 8538, 8543 (Q7), 8553, 8584 | Count coins (88c), "write the room" totals to $1.00, "how can you make 43c" (draw coins) | Partly. `coins` counts; never asks to **make** an amount |
| **Data and graphs** | 8526, 8585, 8586, 8587 (tally and bar), 8542 (pictograph key 5), 8561 to 8562 | Tally to total, picture graph, bar graph, "how many more", spinner experiment | Built (`graph`, `picto`, `c_tally`). No tally-to-total, no "complete the graph" |
| **Science: weather** | 8588 to 8593 | TEKS 2.10B and 2.10C, Lesson 5: daily temperature, rain in inches (0, 0.2, 0.05), conditions, temperature bar graph (0 to 100 by 5s), precipitation graph (0 to 4 by 0.5), conditions pictograph | Partly. "Earth and sky" has a few weather questions from general TEKS, not from his class |
| **Reading** | 8487, 8488, 8509 | Nonfiction passage with highlighted vocabulary, oral reading fluency graph (3 reads), "Foods from animals" labelled pictures | **No** passages yet |
| **Map and code puzzles** | 8521, 8554, 8555 | "I Find My Nest", "Cheesy Subtraction", "Lost Cheese Addition": solve each fact, it gives N, S, E or W, then trace the path on a grid | **No.** Fits a finale |

## 2. What the work says about weak spots

Most of his work is strong: the place-value unit test (19 questions) is checked correct, and several exit tickets are 100%. Spots to target:

1. **Units (3 sheets).** 8501 (2 of 8 test answers wrong, both unit mix-ups: "4 cm" on an inch ruler, "in(es)" on a cm ruler), and 8556 (cm cubes recorded as "16 in"). The arithmetic was right each time.
2. **Reading a scale on a number line (8566).** Point B between 50 and 70, matched to 53 and marked wrong: the ticks are 2 apart. The distance sheet (8507) is fine when labels are shown at each jump.
3. **Skip counting by 8 (8583).** 64, 72, then 81 instead of 80. Steps of 6 to 9 are the multiplication tables the class will need next.
4. **Number-line subtraction slip (8552).** 73 - 31 written as 52. Same page: 38 + 42 and 92 - 38 right.
5. **Estimate vs actual with two units (8505).** His explanation is correct ("centimeter cubes are smaller than inch tiles, so it takes more"). Keep this idea as a question type.
6. **Going beyond the grade.** He wrote 100,169 for "more than 789" (8485), and worked 4-digit sums with drawings (8519, 8520). Add a harder level, so the game keeps up.

## 3. Question types to add or change

Contract unchanged: `GEN[type](level)` returns `{prompt, big, visual, choices, answer, hint}`, 3 levels, answer in choices, no duplicates, no negatives. Numbers are seeds from the sheets; wording is original.

### 3.1 Measurement (`s_meas`, first priority; raise `n` from 8 to 10)

| Type | What the child sees | Levels |
| --- | --- | --- |
| `unit` | Ruler picture, INCH or CM, with an object. Choices carry units ("3 in", "3 cm", "4 in"), so a wrong unit is a wrong answer | L1 starts at 0; L2 both rulers mixed; L3 object off zero |
| `unitwhich` | "Which unit does this ruler use?"; "Which tool measures a desk (ruler, tape, yardstick)?" | L1 inch vs cm; L2 + feet, meters; L3 pick unit for an object |
| `tiles` | A row of inch tiles or cm cubes along an object. "Who used the tiles correctly: gaps, overlap, crooked?" Then "How long is it?" (8518 Amelia/Lila, 8516 Mark/Melissa, 8563 Matt, 8564 Sara) | L1 count; L2 spot the mistake; L3 explain |
| `cmpunit` | "A pencil is 7 inch tiles or 19 cm cubes. Which unit is smaller? Which takes more?" (8505) | L1 smaller unit; L2 which takes more; L3 estimate in a second unit |
| `mstory` | Ruler picture plus a story: N equal pieces (5 in x 3), cut off k, needs 20 has 9, two equal crayons (the school test) | L1 one step; L2 equal pieces; L3 two steps |
| `path` | Bent snail path with labelled segments (6, 5, 2; or 23 cm). Total and "how much longer than the straight path" (8494, 8557) | L1 two segments; L2 three; L3 compare |
| `rulerwho` | "Who used the ruler correctly?" Add the off-zero rule only after the teacher check (section 7) | L1 to L3 |
| `tool` | Best tool and estimate ("a paper clip is about 1 in, 10 in or 100 in") (8493) | L1 tool; L2 estimate; L3 unit |

Challenge: new `c_unitmix` (units mixed with two-step stories).

### 3.2 Number lines (new skill `s_nline`, "Number lines", after Place value)

- `nline` read: a point on a line with ticks 1, 2, 5, 10, 25 or 100 apart and two labelled marks. "What number is point B?" Wrong answers include the label the child might read off the nearest tick (53 for 54).
- `nline` place: "Which point is 350?" on lines such as 300 to 400, 400 to 450, 900 to 1,100 (8514).
- `nline` distance: "How far is A from B?" with jumps drawn (8507). Scales from 1 up to 100, then 0 to 1,200.
- `nlstory`: pick the number-line model for a story (64 brownies + ? = 92; 8541). Open-line jumps for 73 - 31 and 92 - 38 (8552), with distractors that show the slip (-1, -30 giving 52).
- Replaces the "S/C/R number-line strategies" item in the old backlog.

### 3.3 Skip counting and patterns (`s_pv`)

- `skip` widened: steps 2 to 12 plus 17, forward and backward, start from any number (8574, 8583, 8567). "Find the rule." L1 steps 2, 3, 4, 5, 10; L2 steps 6 to 9; L3 backward and 12, 17.
- `ba` (Before, Between, After): 11, 12, ? ; 35, ?, 37; ?, 149, 150; up to 200, then to 1,000 (Lessons 1, 8579 and 8580).
- This also builds toward multiplication tables (backlog item 2).

### 3.4 Compare and order (`s_cmp`)

- `genum` ("Generate a number"): pick the number that is greater than 215, less than 308, or **between** 127 and 435; or greater than a block model (Set A, Set B; 8590). L1 within 100, L2 within 1,000, L3 between, and past 1,000.
- `cmp` upgrade: L1 adds one-digit vs two-digit, 100, equal pairs, compare with 10, and the alligator picture (mouth opens toward the bigger number). L3 adds mixed forms from Lesson 15 (8568 to 8572, 8577): words ("908 vs nine hundred eighty"), expanded, tens ("10 tens vs 101", "12 hundreds vs 12 tens"), and computations ("36 - 10 vs 2 tens 5 ones"), up to 1,200.
- `tenscmp`: "42 tens or 390?" (Noah and Charlie, 8569 to 8571).
- `order` upgrade: items shown as blocks (8572) or a place-value chart (8511, 8578), and "greatest to least".
- `tenmore` L3: boundaries (600 - 10 = 590, 194 - 100 = 94, 990 + 10 = 1,000).

### 3.5 Place value (`s_pv`)

- `unitform`/`bundle`: "14 ones = 1 ten and how many ones?", "10 tens = 1 hundred", "10 hundreds = 1 thousand", "12 hundreds is how many thousands and hundreds?" (Lessons 11 and 13).
- `blockexp`: blocks picture (including a 1,000 cube) and "which expressions equal this? Select TWO" (the test uses this format: 8533, 8534; allow a two-answer mode for 3-4 choices).
- `clue`: "My number is 3-digit. The 6 is worth 600. The 8 is worth 80. The ones digit is 4. What is it?" (8531).
- `blockadd`: blocks plus extra ones (8491). L1 no regroup; L2 makes a new ten; L3 hundreds.
- `words`: extend to 1,200 and to expressions ("four hundred nineteen" vs 419 vs 491).

### 3.6 Add and subtract (`s_add`, `s_sub`)

- **`add3d`, `sub3d` (new, 3-digit with regrouping):** 356 + 468, 542 + 399, 612 + 289; 804 - 659, 500 - 268, 130 - 58. L1 one regroup; L2 two regroups; L3 across zeros (1,000 - 375). Hints show the H/T/O chart he draws.
- Challenge `c_add4`, `c_sub4`: 4-digit sums (1,236 + 764, 2,450 + 1,380, 3,200 - 1,450), since he is already doing them.
- `subzero`: top number ends in 0 or is 100 (80 - 49, 90 - 44, 100 - 22, 50 - 19).
- `teenpair`: known fact and its teen twin ("7 - 3 = 4, so 17 - 3 = ?"; "6 + 4 = 10, so 16 + 4 = ?"), from Bluebonnet Lessons 11 and 13 (8527, 8495, 8496).
- `plus9`: add 8, 9 or 10 by going to ten, including the "10 + ? = 32" and "8 + ? = 29" missing-addend sheets (8498, 8556).
- `domino`: a domino picture (two halves) plus a third number: 5 + 1 + 6 (8574 and others). Three-term sums, backlog item 2.
- `samesum` ("which expression equals 46?") for the colour-by-answer sheets (8489, 8596 to 8597). Best as Challenge.
- `tf` ("True or false?"): already built; add a "fix it" step when the answer is false (8567).

### 3.7 Word problems (`s_story`)

- `stype`: "Join, Take away, or Parts make a whole?" (8492, small numbers).
- `story`: draw the open-line jumps as a picture on 2-digit stories (8506, 8550, 8551) and add the H/T/O chart; includes `nlstory` from 3.2.

### 3.8 Time (`s_time`)

- `clockpick`: "Which clock shows 7:30?" with three clocks (the test, 8504).
- `clockmatch`: match an analog clock to a digital display, and the reverse (8523). Needs a digital-display SVG (7-segment); local only.
- `setclock` (touch): drag the minute hand to show 3:45, 11:30, 6:15, or 12:55 with both hands (8528, 8529).
- `clock` L3: confirm quarter and half hour first, then to 5 minutes, then "skip count by 5" hint.

### 3.9 Money (`s_money`)

- `coinbuild`: "Which coins make 43c?" pick from three coin sets (L1 one coin set; L2 different sets; L3 fewest coins). Then tap-to-build on a coin tray (8538, 8584).
- `coins` L3: totals up to $1.00 in ¢ (8553), and "88c" style test items (8543).

### 3.10 Data (`s_data`)

- `tally2total` ("Fill the tally chart, then how many altogether? how many more?") (8526, 8585, 8586).
- `complete graph`: tap to colour the bars, scale 0 to 8 (Angry Birds, 8526; sea creatures, 8587).
- `pictokey`: pictograph with key 5 to a table (8542 Q14).
- Keep `graph` and `picto`.

### 3.11 Science: Weather (new skill from his class, TEKS 2.10B and 2.10C)

Class material (8588 to 8593): weather word, temperature in °F, precipitation in inches, graph by day.

- `SCI.weather` bank (about 24 questions): conditions (sunny, cloudy, partly cloudy, rainy, windy, stormy, snowy), tools (thermometer, rain gauge, wind sock or vane), "which day was hottest".
- `wxtemp`, `wxrain`: a small bar graph (temperature scale 0 to 100 by 5; rain 0 to 4 by 0.5, decimals like 0.2 and 0.05 only read, not added) and questions on it.
- Add scenes to `SC`/`SCENE_MAP` where the SMIL scenes exist. Mark "Earth and sky" as general; Weather as class-matched.

### 3.12 Reading (new skill `r_read`)

- `passage`: original 40 to 70 word nonfiction text with a picture and labelled parts, then central idea, detail, vocabulary in context, text feature (caption, label) (8487, 8509). Use words of the same kind as his highlights (shiny, jolly, tasty, celebrate, lovely) as vocabulary, not the teacher's passage. 10 passages at launch, 3 questions each.
- A labelled-picture format like "Foods from animals" (milk, cheese, butter, eggs) is a good text-feature picture type.
- Parent-reviewed typed answers stay out of scope (backlog item 12).

### 3.13 Fluency log and map puzzle (optional)

- Fluency log (8487, 8488): parent-only in the parent view. Pick an original passage, time one minute, type words read, draw the 1st, 2nd, 3rd read bars on a 0 to 180 scale. Saves to `save.orf`. No microphone.
- **Map run finale**: solve a fact, and its answer is a direction (N, S, E, W) and a distance; the ball or player moves across a pitch grid to the goal (8521, 8554, 8555). A new `finMap` in `FIN`; needs a `fin*` function that ends in `endFinale`, never loses, about 12 seconds.

## 4. Game features from the sheets

- **Beat your own time (Sprint)**: Fast Facts and the Bluebonnet sprints (44 problems, "Number correct", "Improvement"). Optional ⚡ Sprint on Addition and Subtraction: 20 questions, a clock that counts up, never down, compared with the best saved time. Saves `save.best[skillId]`. No penalty.
- **Test-style mode**: A, B, C letters and "Select TWO answers" in Measurement, Place value and Time, because the school test uses both.
- **Parent view**: "Unit mistakes: right number, wrong unit" note (a miss is a unit slip when the chosen distractor has the same number).

## 5. Order of work

| Phase | Work | Why |
| --- | --- | --- |
| 1 | 3.1 Measurement (`unit`, `unitwhich`, `tiles`, `cmpunit`, `mstory`, `path`, `tool`) | 3 sheets show the unit mix-up; thinnest pools |
| 2 | 3.2 Number lines (new skill) and 3.3 skip counting, `ba` | No generator at all; scale reading and the 8s slip |
| 3 | 3.6 `add3d`, `sub3d`, `domino`, `plus9`, `teenpair`, `subzero`, `samesum`; Sprint mode | Regrouping gap; many sheets |
| 4 | 3.4 compare and order, 3.5 place value | Small upgrades to strong skills; "select TWO" mode |
| 5 | 3.7 word problems, 3.8 time, 3.9 money, 3.10 data | Independent, small |
| 6 | 3.11 Weather (science) | Real class material, 6 sheets |
| 7 | 3.12 Reading passages | Largest content job (30 questions), low code risk |
| 8 | 3.13 fluency log, Map run finale, test-style letters | Optional |

Each phase ends in a release.

## 6. Per-release checklist (from CLAUDE.md)

1. Fuzz every new and changed generator, 3000 runs per type per level: answer in choices, no duplicate choices, no negative, NaN or undefined. Report the distinct-question count per type; flag any pool under about 12 at L1.
2. Put each new type in its skill's `types` (or `ch`) in `TREE`; `CAT` is derived. New skills (`s_nline`, `r_read`, Weather) need `TREE` entries and a "Best after X" tag.
3. `sw.js`: bump `VERSION` (`goalrush-v9`, v10 ...). Everything is inline in `index.html`, so `FILES` is unchanged unless a file is added.
4. Save shape: `save.lv` is per type and new types start at the default level, so no migration is expected; confirm by loading a v8 save. Sprint adds `save.best`; the fluency log adds `save.orf`. Default both when missing.
5. Playwright playthrough of changed skills (right and wrong answers, Challenge, Mix it up, parent view), and a touch check of `setclock`. No page errors.
6. Offline check (serve, load, stop the server, reload). Last run on v2; run it at the first release and at the end.
7. Visual check at 430px wide for new pictures: rulers with units, tiles, number lines with ticks, snail path, alligator, clock choices, digital clock, weather graphs.

## 7. Docs to update after each release

- `docs/learning-library.md`, then re-export it from the Claude Doc (the Doc is the master): add "Photo batch 2" with section 1, the Bluebonnet lessons, the Region 4 sheets, the weather unit (TEKS 2.10B, 2.10C), and the weak-spot list.
- `docs/BUILD_LOG.md`: one entry per version.
- `CLAUDE.md`: replace "Next work" with the remaining phases; note that Science now has class-matched Weather.

## 8. Open questions

1. On "Using a Ruler: Who Is Correct?" (8490) is the intended answer only Student A? The teacher circled A in red; Aayam circled B and C. This decides the `rulerwho` rule.
2. Where on 8566 is point B? It reads as 54 (ticks 2 apart), but I judged it from a photo; confirm before writing the "wrong answer is the nearest tick" distractor.
3. Does he use a touch device only? It matters for `setclock`, drag-and-drop ordering and the map finale.
