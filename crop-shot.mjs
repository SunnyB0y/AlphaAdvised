import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/Suryansh/AppData/Local/Temp/node_modules/puppeteer');

const browser = await puppeteer.launch({
  headless: true,
  executablePath: 'C:/Users/Suryansh/.cache/puppeteer/chrome/win64-145.0.7632.77/chrome-win64/chrome.exe',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(process.argv[2] || 'http://localhost:3000', { waitUntil: 'networkidle2' });

// Full header
await page.screenshot({ path: 'temporary screenshots/crop-header.png', clip: { x:0, y:0, width:1440, height:900 } });

// Cards + sidebar detail
await page.screenshot({ path: 'temporary screenshots/crop-cards.png', clip: { x:0, y:250, width:1440, height:700 } });

await browser.close();
console.log('Done — 2 crops saved.');
