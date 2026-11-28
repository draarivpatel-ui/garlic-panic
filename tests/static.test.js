const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file));

test("browser game keeps the six microgame contract", () => {
  const html = read("index.html");
  assert.ok(html.includes('<canvas id="gameCanvas" width="640" height="360">'));
  assert.equal((html.match(/data-jump="/g) || []).length, 6);
  for (const label of ["DODGE!", "MASH!", "CATCH!", "TIMING!", "SLICE!", "SORT!"]) {
    assert.ok(html.includes(label), label);
  }
  for (const contract of [
    "TOTAL_ROUNDS: 12",
    "MAX_LIVES: 5",
    "MINIGAME_COUNT: 6",
    "BASE_TIME: 7.0",
    "garlic_panic_high_score",
    "garlic_panic_best_streak"
  ]) {
    assert.ok(html.includes(contract), contract);
  }
  assert.ok(!/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\b/.test(html));
});

test("godot project and scene graph remain wired", () => {
  const project = read("project.godot");
  assert.ok(project.includes('run/main_scene="res://scenes/title_screen.tscn"'));
  assert.ok(project.includes('Global="*res://scripts/global.gd"'));
  assert.ok(project.includes("window/size/viewport_width=640"));
  assert.ok(project.includes("window/size/viewport_height=360"));

  const scripts = {
    1: "minigame_dodge.gd",
    2: "minigame_mash.gd",
    3: "minigame_catch.gd",
    4: "minigame_4.gd",
    5: "minigame_5.gd",
    6: "minigame_6.gd"
  };
  for (const [index, script] of Object.entries(scripts)) {
    const scene = read(`scenes/minigame_${index}.tscn`);
    assert.ok(scene.includes(`res://scripts/${script}`), script);
    assert.ok(exists(`scripts/${script}`), script);
  }
  for (const file of ["scenes/title_screen.tscn", "scenes/timer_screen.tscn", "scenes/death_screen.tscn", "scenes/done_screen.tscn"]) {
    assert.ok(exists(file), file);
  }
});

test("vector assets and local documents stay present", () => {
  for (const file of ["assets/garlic.svg", "assets/spike.svg", "assets/star.svg", "icon.svg"]) {
    const svg = read(file);
    assert.ok(svg.includes("<svg"), file);
  }
  for (const file of ["README.md", "LICENSE", "index.html"]) {
    assert.ok(exists(file), file);
  }
});

test("text assets do not contain machine-local paths", () => {
  const extensions = new Set([".html", ".gd", ".tscn", ".svg", ".godot", ".md", ".json", ".yml"]);
  const pending = [root];
  const files = [];
  while (pending.length) {
    const current = pending.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) pending.push(full);
      else if (extensions.has(path.extname(entry.name))) files.push(full);
    }
  }
  assert.ok(files.length > 20);
  for (const file of files) {
    assert.ok(!read(path.relative(root, file)).includes("/Users/"), path.relative(root, file));
  }
});
