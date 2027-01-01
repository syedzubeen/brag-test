#!/usr/bin/env node
// Write product.json into both cuts' index.html as per-scene variable values.
//
//   node apply-product.mjs            # apply product.json
//   node apply-product.mjs other.json # apply a different product file
//
// Only values change. Layout, timing, music and motion stay as they are.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const productPath = join(here, process.argv[2] ?? "product.json");
const product = JSON.parse(readFileSync(productPath, "utf8"));

// Which parts of product.json feed which scene. Scenes 3 and 4 share one
// photograph, so it holds still across the cut between them.
const SOURCES = {
  backlight:    ["opening", { photo: "opener" }],
  reveal:       ["reveal", { photo: "hero" }],
  illumination: ["suction", { photo: "feature" }],
  stopwatch:    ["power", { photo: "feature" }],
  functions:    ["functions", { photo: "inuse" }],
  build:        ["build", { photo: "profile" }],
  endurance:    ["endurance", { photo: "back" }],
  lockup:       ["lockup", { photo: "hero" }],
};

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let totalWritten = 0;
const problems = [];

for (const cut of ["landscape", "vertical"]) {
  const indexPath = join(here, cut, "index.html");
  let html = readFileSync(indexPath, "utf8");
  // the scene files are the authority on which variables exist
  const declared = JSON.parse(readFileSync(join(here, cut, "_defaults.json"), "utf8"));

  for (const [scene, sources] of Object.entries(SOURCES)) {
    const key = Object.keys(declared).find(
      (k) => Object.keys(declared[k]).length && sceneOf(k) === scene,
    );
    if (!key) { problems.push(`${cut}: no declared variables for ${scene}`); continue; }

    const candidate = {};
    for (const src of sources) {
      if (typeof src === "string") Object.assign(candidate, product[src] ?? {});
      else for (const [varName, photoKey] of Object.entries(src)) {
        candidate[varName] = product.photos?.[photoKey];
      }
    }

    const values = {};
    for (const varName of Object.keys(declared[key])) {
      const v = candidate[varName];
      if (v === undefined) { problems.push(`${cut}/${scene}: product.json has no value for "${varName}"`); continue; }
      values[varName] = v;
    }

    const re = new RegExp(
      `(data-composition-src="compositions/${scene}\\.html"\\n\\s*data-variable-values=')[^']*(')`,
    );
    if (!re.test(html)) { problems.push(`${cut}: could not find the ${scene} host`); continue; }
    html = html.replace(re, (_m, a, b) => a + esc(JSON.stringify(values)) + b);
    totalWritten += Object.keys(values).length;
  }

  writeFileSync(indexPath, html);
  console.log(`${cut}/index.html updated`);
}

function sceneOf(prefix) {
  return { s1: "backlight", s2: "reveal", s3: "illumination", s4: "stopwatch",
           s5: "functions", s6: "build", s7: "endurance", s8: "lockup" }[prefix];
}

if (problems.length) {
  console.error("\nProblems:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}
console.log(`\n${totalWritten} values written across both cuts.`);
console.log("Next: cd landscape && npx hyperframes check   (then the same in vertical)");
