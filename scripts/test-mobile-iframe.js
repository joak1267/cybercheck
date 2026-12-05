const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

// HTML test file that loads localhost in an iframe of 390px
const iframeHtml = path.join(__dirname, "..", "public", "audit", "iframe_mobile.html");
fs.writeFileSync(
  iframeHtml,
  `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { margin: 0; padding: 0; background: #030712; display: flex; justify-content: center; }
    iframe { width: 390px; height: 844px; border: 2px solid cyan; }
  </style>
</head>
<body>
  <iframe src="http://localhost:3000" scrolling="no"></iframe>
</body>
</html>`
);

const tempOut = path.join(process.env.TEMP || "C:\\temp", "iframe_test.png");
spawnSync(
  BROWSER_PATH,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    `--screenshot=${tempOut}`,
    "--window-size=800,950",
    "--virtual-time-budget=3000",
    "http://localhost:3000/audit/iframe_mobile.html",
  ],
  { stdio: "inherit" }
);

const finalOut = path.join(__dirname, "..", "public", "audit", "iframe_mobile.png");
if (fs.existsSync(tempOut)) {
  fs.copyFileSync(tempOut, finalOut);
  console.log("Iframe screenshot saved to:", finalOut);
}
