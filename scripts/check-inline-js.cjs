const fs = require("node:fs");
const vm = require("node:vm");

for (const file of ["index.html", "admin.html"]) {
  const html = fs.readFileSync(file, "utf8");
  const scripts = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)];
  let checked = 0;

  for (const [index, match] of scripts.entries()) {
    const attributes = match[1] || "";
    const source = (match[2] || "").trim();
    if (!source || /type\\s*=\\s*["']application\\/ld\\+json["']/i.test(attributes)) continue;
    new vm.Script(source, { filename: file + " inline script " + index });
    checked += 1;
  }

  console.log(file + ": " + checked + " inline script(s) passed syntax validation");
}
