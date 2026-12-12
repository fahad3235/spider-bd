# Spider BD — মাকড়সা

An offline, bilingual (English / বাংলা) field guide to twelve spiders you can
actually meet in Bangladesh — in gardens, rice fields and ceiling corners.

## Problem

Spiders are among the most useful animals in a Bangladeshi home or field —
they eat mosquitoes, cockroaches and rice pests — yet most people meet them
with fear and no way to tell a harmless house hunter from something to leave
alone. Published checklists exist, but they are academic papers, not a pocket
guide. Spider BD turns that published record into a searchable, bilingual,
offline identification tool with a sighting log.

## Features

- **Directory of 12 species** recorded in Bangladesh — signature spider
  (*Argiope anasuja*), giant golden orb-weaver (*Trichonephila pilipes*),
  pantropical huntsman (*Heteropoda venatoria*), two-striped and heavy-bodied
  jumping spiders, banded *Phintella*, decorative *Leucauge*, tent-web and
  trashline orb-weavers, lynx spider, wolf spider and cellar spider.
- **Search** in English, বাংলা or scientific name; **filter** by habitat
  (home / garden / field / forest edge / wetland) and web type
  (orb / sheet / funnel / no catching web); **sort** by name or body size;
  favourites-only view.
- **Detail panel** per species: where to look, how to identify, what it eats,
  one good-to-know fact — plus a favourite toggle and a personal note, both
  persisted.
- **Compare** any two species by approximate adult female body length, with a
  plain-language verdict (difference in mm and ratio).
- **Sighting log** with validation (known species, place required, real date,
  future dates rejected, count 1–999), totals, and delete.
- **10-question bilingual quiz** with per-answer explanations and a persisted
  best score.
- **10-term searchable glossary** (arachnid, spinnerets, stabilimentum, …).
- **EN/বাংলা toggle** persisted, with Bengali digits in বাংলা mode.
- **Export / strict import / typed-DELETE erase** of all local data.
- **Fully offline**: no network requests, no accounts, no tracking. Data lives
  only in `localStorage`.

## Verified numbers (with sources, shown in the app)

- **334** spider species in 21 families and 100 genera — Biswas (2019),
  *Checklist of the spider fauna of Bangladesh*, Bangladesh Journal of Zoology
  47(2):185–227.
- **412** species under 134 genera and 22 families — Banglapedia, “Spider”.
  The two counts differ because checklists differ by year and method; the app
  labels both instead of picking one silently.
- **116** species in 11 families in one year (2013–14) on Jahangirnagar
  University campus alone — Rain, Howlader & Bashar (2016).
- **122** jumping-spider species (Salticidae) in the 2019 checklist.

Body lengths are typical adult female approximations for identification help,
not measurements of any individual.

## Safety

Never handle an unknown spider. Move one outside with a glass and card. This
guide is not medical advice — seek care for any worrying bite.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend.

```
index.html        page structure
css/styles.css    responsive dark field-guide theme
js/data.js        12 species, 6 facts, 10 quiz questions, 10 glossary terms
js/logic.js       pure logic (filter/sort/compare/validate/quiz/import)
js/app.js         DOM rendering, i18n, localStorage state
tests/run-tests.js  Node unit tests
```

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/spider-bd.git
cd spider-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js
```

35 unit tests cover data integrity (12 species, EN+BN fields, valid
habitat/web/activity values), search in English/বাংলা/scientific name,
filters, sorting, size comparison, sighting validation (including future and
impossible dates), quiz scoring, glossary search, and strict import
validation. Headless-Chrome smoke tests (1280px and 390px) verified
rendering, search, detail, favourite/note persistence, compare verdict,
sighting add/reject/delete, quiz flow, বাংলা toggle with Bengali digits, no
console errors, no horizontal overflow and zero network requests.
See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables, no secrets, no API keys.

## Deployment

Static site — GitHub Pages (main branch, root) or any static host. It also
works directly from `file://`.

## Limitations

- Twelve common species only, out of 334+ recorded in Bangladesh; this is a
  starter guide, not a taxonomic key. Similar species can look alike —
  confirm unusual finds with an expert or a photo record.
- Body lengths are approximate adult female values; males are often much
  smaller.
- Identification notes are general guidance, not a safety determination.
- Data is per-browser (`localStorage`); use Export/Import to move it.

## Status

Built and tested as part of the MUSE Project Factory. See the repository and
`TEST_RESULTS.md` for the current publication status.
