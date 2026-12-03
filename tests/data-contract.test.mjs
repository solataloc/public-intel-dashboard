// tests/data-contract.test.mjs -- the invariants this project claims to hold.
//
// Run: node --test tests/
//
// These are not "does the page look right" tests. They are the four promises the
// README makes, expressed as assertions that fail the build when a refresh breaks
// them: provenance on every record, a written basis for every derived number,
// no invented identifiers, and no upgrade of a source URL to plain HTTP.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = path.join(ROOT, "data");

function loadGlobal(file) {
  const src = fs.readFileSync(path.join(DATA_DIR, file), "utf8");
  const sandbox = {};
  new Function("window", src)(sandbox); // data files are plain assignments, no imports
  const keys = Object.keys(sandbox);
  assert.equal(keys.length, 1, `${file} must define exactly one global, found ${keys.join(", ")}`);
  return { name: keys[0], data: sandbox[keys[0]] };
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\d*\./, "");
  } catch {
    return null;
  }
}

function collectUrls(node, out = []) {
  if (typeof node === "string") {
    if (/^https?:\/\//.test(node)) out.push(node);
  } else if (Array.isArray(node)) {
    node.forEach((v) => collectUrls(v, out));
  } else if (node && typeof node === "object") {
    Object.values(node).forEach((v) => collectUrls(v, out));
  }
  return out;
}

const FILES = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".js"));

test("every data file is a single, CONSTANT_CASE global", () => {
  assert.ok(FILES.length >= 9, `expected the full data set, found ${FILES.length} files`);
  for (const file of FILES) {
    const { name } = loadGlobal(file);
    assert.match(name, /^[A-Z][A-Z0-9_]*$/, `${file}: global ${name} is not CONSTANT_CASE`);
  }
});

test("every dataset states who it is about, where it came from, and when", () => {
  // countries_borders.js is raw coastline geometry, not a dataset: it carries no
  // meta by design and is checked separately below.
  for (const file of FILES.filter((f) => f !== "countries_borders.js")) {
    const { data } = loadGlobal(file);
    assert.ok(data.meta, `${file}: missing meta`);
    for (const field of ["company", "source", "generated"]) {
      assert.ok(data.meta[field], `${file}: meta.${field} is empty`);
    }
  }
});

test("the coastline geometry is a country-to-polyline map", () => {
  const { data } = loadGlobal("countries_borders.js");
  const entries = Object.entries(data);
  assert.ok(entries.length >= 10, "too few countries to draw a world map");
  // country -> [ring, ring, ...]  and  ring -> [[lng, lat], ...]
  for (const [country, rings] of entries) {
    assert.ok(Array.isArray(rings) && rings.length >= 1, `${country}: no rings`);
    for (const ring of rings) {
      assert.ok(ring.length >= 3, `${country}: degenerate ring`);
      for (const vertex of ring) {
        assert.equal(vertex.length, 2, `${country}: a vertex is not a [lng, lat] pair`);
        const [lng, lat] = vertex;
        assert.ok(lng >= -180 && lng <= 180, `${country}: longitude ${lng} out of range`);
        assert.ok(lat >= -90 && lat <= 90, `${country}: latitude ${lat} out of range`);
      }
    }
  }
});

test("no citation is served over plain HTTP", () => {
  for (const file of FILES) {
    const { data } = loadGlobal(file);
    for (const url of collectUrls(data)) {
      assert.ok(url.startsWith("https://"), `${file}: insecure citation ${url}`);
    }
  }
});

test("every citation is a resolvable absolute URL", () => {
  for (const file of FILES) {
    const { data } = loadGlobal(file);
    for (const url of collectUrls(data)) {
      const host = hostOf(url);
      assert.ok(host && host.includes("."), `${file}: unparseable citation ${url}`);
    }
  }
});

test("headcount series carries a source per year", () => {
  for (const file of ["personnel_data.js", "alma_personnel_data.js"]) {
    const { data } = loadGlobal(file);
    assert.ok(data.headcount_trend.length >= 4, `${file}: series too short to be a trend`);
    for (const row of data.headcount_trend) {
      assert.ok(row.year, `${file}: row without year`);
      assert.ok(row.total > 0, `${file}: ${row.year} has no total`);
      assert.ok(row.source_url, `${file}: ${row.year} has no source_url`);
    }
  }
});

test("every officer event is sourced and uniquely identified", () => {
  for (const file of ["personnel_data.js", "alma_personnel_data.js"]) {
    const { data } = loadGlobal(file);
    const ids = new Set();
    for (const ev of data.events) {
      assert.ok(ev.name, `${file}: event without a name`);
      assert.ok(!ids.has(ev.id), `${file}: duplicate event id ${ev.id}`);
      ids.add(ev.id);
      // A filing often gives only "December 2025", and sometimes gives nothing at
      // all. Both are recorded as-is rather than padded into a fake exact day.
      assert.match(ev.date, /^(\d{4}(-\d{2}(-\d{2})?)?|—)$/, `${file}: ${ev.name} has a malformed date`);
      if (ev.date === "—") {
        assert.ok(ev.note && ev.note.trim(), `${file}: ${ev.name} has an unknown date and no note`);
      }
      const hasSource = (ev.sources && ev.sources.length > 0) || ev.source_url;
      assert.ok(hasSource, `${file}: ${ev.name} has no citation`);
    }
  }
});

test("every derived figure states the basis it was derived from", () => {
  const offenders = [];
  const walk = (node, file, trail) => {
    if (Array.isArray(node)) return node.forEach((v, i) => walk(v, file, `${trail}[${i}]`));
    if (!node || typeof node !== "object") return;
    if (node.derived === true) {
      const basis = node.note || node.formula || node.method || node.basis;
      if (!basis || !String(basis).trim()) offenders.push(`${file} ${trail}`);
    }
    for (const [k, v] of Object.entries(node)) walk(v, file, `${trail}.${k}`);
  };
  for (const file of FILES) {
    const { data } = loadGlobal(file);
    walk(data, file, "");
  }
  assert.deepEqual(offenders, [], `derived without a stated basis:\n${offenders.join("\n")}`);
});

test("registration records name an authority, a number and a citation", () => {
  for (const file of ["certs_patents.js", "alma_certs_patents.js"]) {
    const { data } = loadGlobal(file);
    assert.ok(data.registrations.length > 0, `${file}: no registrations`);
    for (const reg of data.registrations) {
      assert.match(reg.authority, /NMPA|FDA/, `${file}: ${reg.reg_no} names no regulator`);
      assert.ok(reg.reg_no, `${file}: registration without a number`);
      assert.ok(reg.source, `${file}: ${reg.reg_no} has no citation`);
    }
  }
});

test("market coordinates are real coordinates", () => {
  for (const file of ["countries_data.js", "alma_countries_data.js"]) {
    const { data } = loadGlobal(file);
    assert.ok(data.markets.length > 0, `${file}: no markets`);
    for (const m of data.markets) {
      assert.ok(m.country, `${file}: market without a country`);
      assert.ok(m.lat >= -90 && m.lat <= 90, `${file}: ${m.country} latitude out of range`);
      assert.ok(m.lng >= -180 && m.lng <= 180, `${file}: ${m.country} longitude out of range`);
    }
  }
});
