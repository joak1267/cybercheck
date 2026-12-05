const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

// 1. Locate Chrome or Edge on Windows
const BROWSER_PATHS = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];

function findBrowser() {
  for (const p of BROWSER_PATHS) {
    if (fs.existsSync(p)) {
      return p;
    }
  }
  return null;
}

// 2. Parse CLI Arguments
const args = process.argv.slice(2);
const route = args.find((a) => a.startsWith("--route="))?.split("=")[1] || "/";
const mode = args.find((a) => a.startsWith("--mode="))?.split("=")[1] || "desktop"; // "desktop" | "mobile" | "full"
const outputName = args.find((a) => a.startsWith("--name="))?.split("=")[1] || `capture_${mode}`;

const browserPath = findBrowser();
if (!browserPath) {
  console.error("Error: No se encontró Microsoft Edge ni Google Chrome en el sistema.");
  process.exit(1);
}

// Ensure destination folder exists in public/audit
const outDir = path.join(__dirname, "..", "public", "audit");
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Determine window dimensions based on mode
let windowSize = "1440,900";
if (mode === "mobile") {
  windowSize = "500,960";
} else if (mode === "full") {
  windowSize = "1440,11000";
} else if (mode === "tablet") {
  windowSize = "768,1024";
}

const targetUrl = `http://localhost:3000${route.startsWith("/") ? route : "/" + route}`;
const tempOut = path.join(process.env.TEMP || "C:\\Users\\soyto.JOAQUIN2206\\AppData\\Local\\Temp", `${outputName}.png`);
const finalOut = path.join(outDir, `${outputName}.png`);

console.log(`[Capture] Tomando captura de: ${targetUrl}`);
console.log(`[Capture] Modo: ${mode} (${windowSize})`);
console.log(`[Capture] Navegador: ${browserPath}`);

const chromeArgs = [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  `--screenshot=${tempOut}`,
  `--window-size=${windowSize}`,
  "--hide-scrollbars",
  "--virtual-time-budget=2000",
];

if (mode === "mobile") {
  chromeArgs.push(
    '--user-agent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1"',
    "--enable-viewport"
  );
}

chromeArgs.push(targetUrl);

const result = spawnSync(browserPath, chromeArgs, { stdio: "pipe", encoding: "utf-8" });

if (fs.existsSync(tempOut)) {
  fs.copyFileSync(tempOut, finalOut);
  console.log(`[Capture] Captura guardada con éxito en:`);
  console.log(`  -> Archivo local: ${finalOut}`);
  console.log(`  -> URL accesible: http://localhost:3000/audit/${outputName}.png`);
} else {
  console.error("[Capture] Falló la generación de la captura.");
  if (result.stderr) console.error(result.stderr);
  process.exit(1);
}
