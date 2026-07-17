const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  console.log("Navigating to Home...");
  await page.goto('http://localhost:4321', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/screenshot-home.png' });

  console.log("Navigating to Services...");
  await page.goto('http://localhost:4321/services', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/screenshot-services.png' });

  console.log("Navigating to Contact...");
  await page.goto('http://localhost:4321/contact', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/screenshot-contact.png' });

  console.log("Navigating to Blog...");
  await page.goto('http://localhost:4321/blog', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/screenshot-blog.png' });

  await browser.close();
  console.log("Done.");
})();
