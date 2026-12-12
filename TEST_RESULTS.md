# Test Results — Spider BD

Date: 2026-12-12 (Asia/Dhaka), 18:00 factory slot.

## Unit tests (Node)

Command: `node tests/run-tests.js`

Result: **35 passed, 0 failed, 35 total.**

Coverage: 12 species with unique ids; EN+BN fields present for every species;
valid habitat/web/activity values and sane sizes; 6 facts, 10 quiz questions
(valid answer indices), 10 glossary terms; Bengali digit conversion; search by
English ("huntsman" → 1), বাংলা ("লিংক্স" → 1) and scientific name ("argiope"
→ 1); no-match search; habitat and web filters; favourites-only; combined
filters; sort by size (golden orb-weaver first descending) and name without
mutating input; size comparison (golden orb vs banded Phintella: bigger,
34 mm difference, ratio > 6; equal sizes; null-safe); sighting validation
(valid + trimmed, unknown species, empty place, future date, impossible date
2026-02-30, bad counts); quiz perfect and zero scores; glossary search in
English and বাংলা; strict import (valid accepted; wrong app, unknown
favourite and bad sighting rejected); no external URLs in data.

Syntax check: `node --check` passed for `js/app.js`, `js/data.js`,
`js/logic.js`.

## Headless-Chrome smoke tests

Raw CDP against headless_shell-1187, `file://`, at 1280px and 390px.

Result: **17/17 at 1280px and 17/17 at 390px (34/34 total).**

Verified at each width: 12 cards render; 6 fact cards render; no horizontal
overflow; search "huntsman" → 1 card, cleared → 12; detail panel opens and
shows the Bangla name (স্বাক্ষর); favourite persists to localStorage; note
persists; compare verdict shows the 34 mm difference; sighting add works;
future-dated sighting rejected; sighting delete works; quiz Q1 correct answer
(index 1, "8 legs") shows "Correct."; glossary renders 10 terms; বাংলা toggle
sets `lang=bn`, shows মাকড়সা and Bengali digits (৩৩৪); zero console/page
errors; zero http(s) network requests.

Note: the first smoke run flagged 1 "network request" per width; inspection
showed it was Chrome's internal `data:` favicon, not a network fetch. The
check was corrected to count http(s) requests only and re-ran green (34/34).

## Visual check

1280×1000 headless screenshot reviewed: hero, six fact cards, safety note,
directory controls and species cards render cleanly in the dark green/gold
theme; Bangla text renders correctly.

## Repairs

One test-harness correction (favicon false positive, above). No app code
repairs were needed.
