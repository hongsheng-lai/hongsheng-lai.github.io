#!/usr/bin/env node
const fs = require("fs");

const md = fs.readFileSync("publications.md", "utf-8");
const entries = [];
const sections = md.split(/^### \d+$/m).slice(1);

for (const section of sections) {
  const entry = {};
  const lines = section.trim().split("\n");
  for (const line of lines) {
    const match = line.match(/^- (\w+(?:_\w+)?): (.+)$/);
    if (match) entry[match[1]] = match[2];
  }
  if (entry.title) entries.push(entry);
}

function renderAuthors(authorsStr) {
  return authorsStr
    .split(", ")
    .map((name) =>
      name.startsWith("**") && name.endsWith("**")
        ? `<strong>${name.slice(2, -2)}</strong>`
        : name
    )
    .join(", ");
}

const pubItems = entries
  .map((e) => {
    const badges = {
      journal: ["journal", "Journal Paper"],
      conference: ["conference", "Conference Paper"],
    };
    const [badgeClass, badgeText] = badges[e.type] || ["preprint", "Preprint"];
    return `        <li class="pub-item">
          <span class="pub-badge ${badgeClass}">${badgeText}</span>
          <span class="pub-title">${e.title}</span>
          <span class="pub-authors">${renderAuthors(e.authors)}</span>
          <span class="pub-venue">${e.venue} <a href="${e.link_url}" target="_blank">${e.link_text}</a></span>
        </li>`;
  })
  .join("\n\n");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Publications - Hong-Sheng Lai</title>
    <meta
      name="description"
      content="Publications by Hong-Sheng Lai in computational genomics, bioinformatics, and AI."
    />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <script src="nav.js"></script>

    <main>
      <h1 class="page-title">Publications</h1>

      <ul class="pub-list">
${pubItems}
      </ul>
    </main>

    <footer>
      <p>Last Updated: December 2026</p>
    </footer>
  </body>
</html>
`;

fs.writeFileSync("publications.html", html);
console.log(`Built publications.html with ${entries.length} entries.`);
