const fs = require("fs");
const path = require("path");

const targetDirs = [
  "apps/web/app",
  "apps/web/ui",
  "apps/web/lib",
];

const replacements = [
  { match: /Dub\.co/g, replace: "Arject.co" },
  { match: /dub\.co/g, replace: "arject.co" },
  { match: /dub\.sh/g, replace: "arject.co" },
  { match: /Dub(?!(\-internal|\/|inc|UI|Utils|Provider|Context|[A-Z]))/g, replace: "Arject" },
];

function processDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (file.endsWith(".tsx") || file.endsWith(".ts") || file.endsWith(".json")) {
      let content = fs.readFileSync(fullPath, "utf8");
      let originalContent = content;
      for (const { match, replace } of replacements) {
        content = content.replace(match, replace);
      }
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, "utf8");
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

targetDirs.forEach(dir => processDirectory(dir));
console.log("Rebranding text complete.");
