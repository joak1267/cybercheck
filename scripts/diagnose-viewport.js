const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

// Let's create an html file that displays innerWidth and inspect it
const testHtml = path.join(__dirname, "..", "public", "audit", "viewport_test.html");
fs.writeFileSync(
  testHtml,
  `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body style="background:black;color:white;font-size:24px;padding:20px;">
  <div id="info">Loading...</div>
  <script>
    document.getElementById('info').innerHTML = 
      'innerWidth: ' + window.innerWidth + '<br>' +
      'outerWidth: ' + window.outerWidth + '<br>' +
      'clientWidth: ' + document.documentElement.clientWidth;
  </script>
</body>
</html>`
);

const tempOut = path.join(process.env.TEMP || "C:\\temp", "diag_vp.png");
spawnSync(
  BROWSER_PATH,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    `--screenshot=${tempOut}`,
    "--window-size=390,844",
    "http://localhost:3000/audit/viewport_test.html",
  ],
  { stdio: "inherit" }
);

console.log("Diagnostic screenshot saved to:", tempOut);
