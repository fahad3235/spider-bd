// Node unit tests for Spider BD. Run: node tests/run-tests.js
const assert = require("assert");
const { SPIDERS, FACTS, QUIZ, GLOSSARY } = require("../js/data.js");
const Logic = require("../js/logic.js");
let passed = 0, failed = 0;
function t(name, fn) { try { fn(); passed++; console.log("PASS", name); } catch (e) { failed++; console.log("FAIL", name, "-", e.message); } }

t("12 spiders, unique ids", () => { assert.strictEqual(SPIDERS.length, 12); assert.strictEqual(new Set(SPIDERS.map(s => s.id)).size, 12); });
t("every spider has EN+BN fields", () => { for (const s of SPIDERS) for (const k of ["en","bn","sci","family","whereEn","whereBn","idEn","idBn","dietEn","dietBn","factEn","factBn"]) assert.ok(s[k] && String(s[k]).length > 1, s.id + "." + k); });
t("habitat/web/activity values valid", () => { for (const s of SPIDERS) { assert.ok(["home","garden","field","forest","wetland"].includes(s.habitat), s.id); assert.ok(["orb","sheet","funnel","none"].includes(s.web), s.id); assert.ok(["day","night"].includes(s.activity), s.id); assert.ok(s.sizeMm > 0 && s.sizeMm < 100, s.id); } });
t("6 facts with EN+BN", () => { assert.strictEqual(FACTS.length, 6); for (const f of FACTS) assert.ok(f.n && f.en && f.bn); });
t("10 quiz questions, valid answer index", () => { assert.strictEqual(QUIZ.length, 10); for (const q of QUIZ) { assert.strictEqual(q.optsEn.length, 4); assert.strictEqual(q.optsBn.length, 4); assert.ok(q.a >= 0 && q.a < 4); assert.ok(q.qEn && q.qBn && q.fEn && q.fBn); } });
t("10 glossary terms EN+BN", () => { assert.strictEqual(GLOSSARY.length, 10); for (const g of GLOSSARY) assert.ok(g.tEn && g.tBn && g.dEn && g.dBn); });
t("bnDigits converts", () => { assert.strictEqual(Logic.bnDigits("334"), "৩৩৪"); assert.strictEqual(Logic.bnDigits("a1b"), "a১b"); });
t("search by english", () => { const r = Logic.filterSpiders(SPIDERS, { q: "huntsman" }); assert.strictEqual(r.length, 1); assert.strictEqual(r[0].id, "huntsman"); });
t("search by bangla", () => { const r = Logic.filterSpiders(SPIDERS, { q: "লিংক্স" }); assert.strictEqual(r.length, 1); assert.strictEqual(r[0].id, "lynx"); });
t("search by scientific name", () => { const r = Logic.filterSpiders(SPIDERS, { q: "argiope" }); assert.strictEqual(r.length, 1); });
t("search no match -> empty", () => { assert.strictEqual(Logic.filterSpiders(SPIDERS, { q: "zzzz" }).length, 0); });
t("habitat filter home", () => { const r = Logic.filterSpiders(SPIDERS, { habitat: "home" }); assert.ok(r.length >= 2 && r.every(s => s.habitat === "home")); });
t("web filter none = hunters", () => { const r = Logic.filterSpiders(SPIDERS, { web: "none" }); assert.ok(r.length >= 4 && r.every(s => s.web === "none")); });
t("favOnly filter", () => { const r = Logic.filterSpiders(SPIDERS, { favOnly: true, favs: ["wolf", "lynx"] }); assert.strictEqual(r.length, 2); });
t("combined filters", () => { const r = Logic.filterSpiders(SPIDERS, { habitat: "garden", web: "orb" }); assert.ok(r.length >= 2 && r.every(s => s.habitat === "garden" && s.web === "orb")); });
t("sort size-desc puts golden orb first", () => { assert.strictEqual(Logic.sortSpiders(SPIDERS, "size-desc")[0].id, "golden-orb"); });
t("sort size-asc smallest first", () => { const r = Logic.sortSpiders(SPIDERS, "size-asc"); assert.ok(r[0].sizeMm <= r[r.length - 1].sizeMm); });
t("sort name alphabetical, input not mutated", () => { const before = SPIDERS[0].id; const r = Logic.sortSpiders(SPIDERS, "name"); assert.strictEqual(SPIDERS[0].id, before); assert.ok(r[0].en <= r[1].en); });
t("compare golden orb vs phintella", () => { const a = SPIDERS.find(s => s.id === "golden-orb"), b = SPIDERS.find(s => s.id === "banded-phintella"); const c = Logic.compareSize(a, b); assert.strictEqual(c.bigger, "golden-orb"); assert.strictEqual(c.diffMm, 34); assert.ok(c.ratio > 6); });
t("compare equal sizes", () => { const c = Logic.compareSize({ id: "x", sizeMm: 6 }, { id: "y", sizeMm: 6 }); assert.strictEqual(c.bigger, null); assert.strictEqual(c.diffMm, 0); });
t("compare null safe", () => { assert.strictEqual(Logic.compareSize(null, SPIDERS[0]), null); });
const ids = SPIDERS.map(s => s.id);
t("valid sighting accepted + trimmed", () => { const v = Logic.validateSighting({ speciesId: "wolf", place: "  Sylhet  ", date: "2026-12-01", count: 2 }, ids, "2026-12-12"); assert.ok(v.ok); assert.strictEqual(v.value.place, "Sylhet"); });
t("sighting rejects unknown species", () => { assert.strictEqual(Logic.validateSighting({ speciesId: "dragon", place: "x", date: "2026-12-01", count: 1 }, ids, "2026-12-12").error, "species"); });
t("sighting rejects empty place", () => { assert.strictEqual(Logic.validateSighting({ speciesId: "wolf", place: " ", date: "2026-12-01", count: 1 }, ids, "2026-12-12").error, "place"); });
t("sighting rejects future date", () => { assert.strictEqual(Logic.validateSighting({ speciesId: "wolf", place: "x", date: "2026-12-13", count: 1 }, ids, "2026-12-12").error, "future"); });
t("sighting rejects impossible date", () => { assert.strictEqual(Logic.validateSighting({ speciesId: "wolf", place: "x", date: "2026-02-30", count: 1 }, ids, "2026-12-12").error, "date"); });
t("sighting rejects bad count", () => { assert.strictEqual(Logic.validateSighting({ speciesId: "wolf", place: "x", date: "2026-12-01", count: 0 }, ids, "2026-12-12").error, "count"); assert.strictEqual(Logic.validateSighting({ speciesId: "wolf", place: "x", date: "2026-12-01", count: 1.5 }, ids, "2026-12-12").error, "count"); });
t("quiz perfect score", () => { const r = Logic.quizScore(QUIZ.map(q => q.a), QUIZ); assert.strictEqual(r.score, 10); assert.strictEqual(r.total, 10); });
t("quiz zero score", () => { const r = Logic.quizScore(QUIZ.map(q => (q.a + 1) % 4), QUIZ); assert.strictEqual(r.score, 0); });
t("glossary search english + bangla", () => { assert.ok(Logic.searchGlossary(GLOSSARY, "orb").length >= 1); assert.ok(Logic.searchGlossary(GLOSSARY, "জাল").length >= 1); assert.strictEqual(Logic.searchGlossary(GLOSSARY, "").length, 10); });
t("import accepts valid export", () => { assert.ok(Logic.validateImport({ app: "spider-bd", favs: ["wolf"], sightings: [{ speciesId: "wolf", place: "Dhaka", date: "2026-01-01", count: 1 }], notes: {} }, ids).ok); });
t("import rejects wrong app", () => { assert.strictEqual(Logic.validateImport({ app: "other", favs: [], sightings: [] }, ids).ok, false); });
t("import rejects unknown favourite", () => { assert.strictEqual(Logic.validateImport({ app: "spider-bd", favs: ["dragon"], sightings: [] }, ids).ok, false); });
t("import rejects bad sighting", () => { assert.strictEqual(Logic.validateImport({ app: "spider-bd", favs: [], sightings: [{ speciesId: "wolf", place: "", date: "2026-01-01", count: 1 }] }, ids).ok, false); });
t("no external URLs in data", () => { assert.ok(!JSON.stringify({ SPIDERS, QUIZ, GLOSSARY }).includes("http")); });

console.log(`\n${passed} passed, ${failed} failed, ${passed + failed} total`);
process.exit(failed ? 1 : 0);
