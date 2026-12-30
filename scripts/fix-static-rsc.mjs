// Next 16's static export writes the App Router prefetch payload for a route to
//   commands/__next.commands/__PAGE__.txt
// while <Link> asks GitHub Pages for the flat sibling
//   commands/__next.commands.__PAGE__.txt
// which 404s. Copy each nested payload beside itself so prefetch (and therefore
// a console with no errors) works on a plain static host. No app behaviour changes.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      const page = path.join(full, "__PAGE__.txt");
      if (fs.existsSync(page)) {
        fs.copyFileSync(page, path.join(dir, `${entry.name}.__PAGE__.txt`));
      }
    }
    walk(full);
  }
}

if (fs.existsSync(out)) {
  walk(out);
  console.log("static RSC payloads: flat prefetch copies in place");
}
