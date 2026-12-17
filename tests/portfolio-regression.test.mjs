import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const systems = read("src/scripts/void-systems.ts");
const systemsCss = read("src/styles/void-systems.css");
const index = read("src/pages/index.astro");

function catalogueRows() {
  const block = systems.match(/const systems:System\[\]=\[([\s\S]*?)\]\.map\(/);
  assert.ok(block, "systems catalogue declaration should exist");
  const rows = [...block[1].matchAll(/\["([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"(?:,\s*"([^"]+)")?\]/g)];
  return rows.map(([, name, group, description, mode, existing]) => ({ name, group, description, mode, existing }));
}

test("the Ω catalogue retains all 60 distinct, named systems", () => {
  const rows = catalogueRows();
  assert.equal(rows.length, 60);
  assert.equal(new Set(rows.map((row) => row.name)).size, 60);
  for (const row of rows) {
    assert.ok(row.name.trim(), "system name must not be empty");
    assert.ok(row.group.trim(), `${row.name}: group must not be empty`);
    assert.ok(row.description.trim(), `${row.name}: description must not be empty`);
    assert.match(row.mode, /^(reflect|compare|timeline|canvas|archive|challenge|matrix|preset|explore)$/);
  }
});

test("catalogue project records remain complete and uniquely addressable", () => {
  const block = systems.match(/const projects=\[([\s\S]*?)\];/);
  assert.ok(block, "project records should exist");
  const rows = [...block[1].matchAll(/name:"([^"]+)",caseId:"([^"]+)",kind:"([^"]+)",stack:"([^"]+)",status:"([^"]+)",focus:"([^"]+)",url:"(https:\/\/[^"]+)"/g)];
  assert.equal(rows.length, 4);
  assert.equal(new Set(rows.map((row) => row[2])).size, 4);
  for (const row of rows) {
    for (const field of row.slice(1, 7)) assert.ok(field.trim());
  }
});

test("local archive keeps a bounded record count and validates imported dates", () => {
  assert.match(systems, /\.slice\(0,80\)/);
  assert.match(systems, /!Number\.isNaN\(Date\.parse\(r\.at\)\)/);
  assert.match(systems, /senju-archive-v1/);
  assert.match(systems, /senju-void-archive-migrated-v1/);
});

test("the systems workspace preserves keyboard, touch and reduced-motion safeguards", () => {
  assert.match(systems, /ctrlKey\|\|k\.metaKey/);
  assert.match(systems, /k\.shiftKey&&k\.key\.toLowerCase\(\)==="o"/);
  assert.match(systemsCss, /:focus-visible/);
  assert.match(systemsCss, /min-height:48px/);
  assert.match(systemsCss, /prefers-reduced-motion:reduce/);
});

test("the portfolio keeps its bilingual entry points and core identity sections", () => {
  for (const id of ["identity", "work", "capabilities", "stack", "contact", "constellation", "build-log"]) {
    assert.ok(index.includes(`id="${id}"`), `missing core section: ${id}`);
  }
  assert.match(index, /data-en/);
  assert.match(index, /data-ar/);
  assert.match(index, /lang="en"/);
});
