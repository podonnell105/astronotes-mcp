import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const plugin = path.join(root, "plugins/astronotes");
const errors = [];

function readJson(rel) {
  const file = path.join(root, rel);
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (err) {
    errors.push(`${rel} is not valid JSON (${err.message})`);
    return null;
  }
  return data;
}

function must(condition, message) {
  if (!condition) errors.push(message);
}

const claude = readJson("plugins/astronotes/.claude-plugin/plugin.json");
const cursor = readJson("plugins/astronotes/.cursor-plugin/plugin.json");
const mcp = readJson("plugins/astronotes/.mcp.json");
const cursorMcp = readJson("plugins/astronotes/mcp.json");
const claudeMarket = readJson(".claude-plugin/marketplace.json");
const cursorMarket = readJson(".cursor-plugin/marketplace.json");

for (const [name, manifest] of [["claude", claude], ["cursor", cursor]]) {
  if (!manifest) continue;
  must(manifest.name === "astronotes", `${name} plugin name must be astronotes`);
  must(manifest.license === "MIT", `${name} plugin license must be MIT`);
  must(manifest.author?.email === "support@astronotes.ai", `${name} author email must be support@astronotes.ai`);
  must(!/all rights reserved/i.test(JSON.stringify(manifest)), `${name} manifest still says all rights reserved`);
}

must(claude?.icon === "https://astronotes.ai/logo.svg", "Claude icon must be the site logo");
must(cursor?.logo === "https://astronotes.ai/logo.svg", "Cursor logo must be the site logo");
must(mcp?.mcpServers?.astronotes?.url === "https://astronotes.ai/mcp", "Claude MCP url");
must(mcp?.mcpServers?.astronotes?.type === "http", "Claude MCP type must be http");
must(cursorMcp?.mcpServers?.astronotes?.url === "https://astronotes.ai/mcp", "Cursor MCP url");
must(claudeMarket?.plugins?.[0]?.source?.endsWith("plugins/astronotes"), "Claude marketplace source");
must(cursorMarket?.plugins?.[0]?.source === "plugins/astronotes", "Cursor marketplace source");
must(cursorMarket?.owner?.email === "support@astronotes.ai", "marketplace owner email");
must(fs.existsSync(path.join(root, "LICENSE")), "root LICENSE missing");
must(fs.readFileSync(path.join(root, "LICENSE"), "utf8").includes("Copyright (c) 2026 Patrick O'Donnell"), "LICENSE copyright");

const skills = path.join(plugin, "skills");
for (const dir of fs.readdirSync(skills)) {
  const file = path.join(skills, dir, "SKILL.md");
  const text = fs.readFileSync(file, "utf8");
  must(text.startsWith("---\n"), `${dir} needs frontmatter`);
  must(/^name:\s+\S+/m.test(text), `${dir} needs a name`);
  must(/^description:\s+\S+/m.test(text), `${dir} needs a description`);
}

const tree = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(md|json|yml|yaml)$/.test(entry.name)) tree.push(fs.readFileSync(full, "utf8"));
  }
}
walk(root);
const joined = tree.join("\n");
must(!/patrick@/i.test(joined), "a file still mentions patrick@");
must(!joined.toLowerCase().includes("solarfix"), "retired name");
must(!/[£$€]\s?\d/.test(joined), "a file contains a money amount");
must(!/all rights reserved/i.test(joined), "all rights reserved remains");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("plugin manifests and skills ok");
