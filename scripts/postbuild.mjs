// Static entry points for client-side routes.
// The host serves a real 404 for unknown paths, so every route needs its own
// folder + index.html; the SPA then reads location.pathname and renders the page.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "dist");
const entry = join(dist, "index.html");

// Contact aliases are shortcut URLs: the app sees the pathname (CONTACT_ALIASES
// in src/main.jsx) and replaces it with /#contact, so each alias only needs its
// own entry file for the host to answer 200 instead of 404.
const routes = [
  "products/abs-faucet-handles",
  "blog/abs-vs-brass-faucet-handles",
  "contact",
  "contact-us",
  "inquiry",
  "rfq",
];

if (!existsSync(entry)) {
  console.error("postbuild: dist/index.html missing");
  process.exit(1);
}

for (const route of routes) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(entry, join(dir, "index.html"));
  console.log("postbuild: entry ->", route + "/");
}
