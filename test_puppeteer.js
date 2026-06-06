const puppeteer = require('puppeteer');
async function run() {
  const browser = await puppeteer.launch({ args: ['--use-fake-ui-for-media-stream'] });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  
  await page.goto('http://localhost:3000');
  
  console.log("Clicking start...");
  await page.click('#start');
  
  await new Promise(r => setTimeout(r, 4000));
  
  const logText = await page.$eval('#log', el => el.textContent);
  console.log("UI LOGS:\n" + logText);
  
  await browser.close();
}
run().catch(e => console.error(e));
