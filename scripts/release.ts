// Usage: pnpm release <patch|minor|major>
// Bumps the version in package.json and prepends a CHANGELOG.md section built from
// the commits since the last release tag. Review, commit and open a PR; merging it publishes.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const bumps = ["patch", "minor", "major"] as const;
type Bump = (typeof bumps)[number];

const bump = process.argv[2] as Bump;
if (!bumps.includes(bump)) {
  console.error(`Usage: pnpm release <${bumps.join("|")}>`);
  process.exit(1);
}

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const current: string = pkg.version;
const [major = 0, minor = 0, patch = 0] = current.split(".").map(Number);
const next =
  bump === "major"
    ? `${major + 1}.0.0`
    : bump === "minor"
      ? `${major}.${minor + 1}.0`
      : `${major}.${minor}.${patch + 1}`;

const commits = execFileSync("git", ["log", `v${current}..HEAD`, "--no-merges", "--format=- %h: %s"], {
  encoding: "utf8",
})
  .split("\n")
  .filter((line) => line && !line.includes("chore(release)"));

if (commits.length === 0) {
  console.error(`No commits since v${current}, nothing to release.`);
  process.exit(1);
}

const heading = `${bump[0]!.toUpperCase()}${bump.slice(1)} Changes`;
const section = `## ${next}\n\n### ${heading}\n\n${commits.join("\n")}\n\n`;
const changelog = readFileSync("CHANGELOG.md", "utf8");
const title = "# trykit\n\n";
const body = changelog.startsWith(title) ? changelog.slice(title.length) : changelog;
writeFileSync("CHANGELOG.md", title + section + body);

pkg.version = next;
writeFileSync("package.json", JSON.stringify(pkg, null, 2) + "\n");

console.log(`Bumped ${current} -> ${next}. Edit CHANGELOG.md if needed, then commit and open a PR.`);
