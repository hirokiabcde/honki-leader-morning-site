import { readFileSync, writeFileSync } from "node:fs";
import { extname } from "node:path";

const root = "/Users/kobayashiyuuki/Downloads/honki-leader-morning-site";
const htmlPath = `${root}/index.html`;
const cssPath = `${root}/styles.css`;
const scriptPath = `${root}/script.js`;

const mimeTypes = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

const toDataUri = (filePath) => {
  const ext = extname(filePath).toLowerCase();
  const mimeType = mimeTypes[ext] || "application/octet-stream";
  const base64 = readFileSync(filePath).toString("base64");
  return `data:${mimeType};base64,${base64}`;
};

let html = readFileSync(htmlPath, "utf8");
const css = readFileSync(cssPath, "utf8");
const script = readFileSync(scriptPath, "utf8");

html = html.replace('<link rel="stylesheet" href="styles.css" />', `<style>\n${css}\n</style>`);
html = html.replace('<script src="script.js"></script>', `<script>\n${script}\n</script>`);

html = html.replace(/src="assets\/([^"]+)"/g, (_, fileName) => {
  const dataUri = toDataUri(`${root}/assets/${fileName}`);
  return `src="${dataUri}"`;
});

writeFileSync(`${root}/share.html`, html);
