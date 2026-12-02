// Fails the build if banned styling patterns appear anywhere in src/.
// Rules: no inline style={{ }}, no CSS Modules, no arbitrary hex colours (-[#...]),
// no arbitrary Tailwind values (w-[437px]) and no CSS file other than src/styles/tailwind.css.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = join(process.cwd(), "src");
const ALLOWED_CSS = join("src", "styles", "tailwind.css");

const CONTENT_RULES = [
  { name: "inline style={{", pattern: /style=\{\{/ },
  { name: "arbitrary colour -[#", pattern: /-\[#/ },
  { name: "arbitrary Tailwind value (e.g. w-[437px])", pattern: /[a-z0-9]-\[[^\]\s]+\]/ },
  { name: "CSS Module import", pattern: /\.module\.(css|scss|sass)/ },
];

const SKIP_CONTENT_CHECK = [/\.test\.tsx?$/];

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const problems = [];

for (const file of walk(ROOT)) {
  const rel = relative(process.cwd(), file);

  if (/\.module\.(css|scss|sass)$/.test(file)) {
    problems.push(`${rel}: CSS Modules are not allowed`);
    continue;
  }
  if (/\.(css|scss|sass|less)$/.test(file)) {
    if (rel !== ALLOWED_CSS && rel.split(sep).join("/") !== ALLOWED_CSS.split(sep).join("/")) {
      problems.push(`${rel}: only src/styles/tailwind.css is allowed`);
    }
    continue;
  }
  if (!/\.(ts|tsx|js|jsx|mjs)$/.test(file)) continue;
  if (SKIP_CONTENT_CHECK.some((re) => re.test(file))) continue;

  readFileSync(file, "utf8")
    .split(/\r?\n/)
    .forEach((line, index) => {
      for (const rule of CONTENT_RULES) {
        if (rule.pattern.test(line)) {
          problems.push(`${rel}:${index + 1}: ${rule.name}\n    ${line.trim()}`);
        }
      }
    });
}

if (problems.length > 0) {
  console.error(`check:styles found ${problems.length} problem(s):\n`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log("check:styles passed: no inline styles, CSS Modules or arbitrary values in src/.");
