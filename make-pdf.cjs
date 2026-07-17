const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Use file:/// protocol for local file
  const filePath = `file:///${path.resolve('manual.html').replace(/\\/g, '/')}`;
  console.log(`Loading ${filePath}`);
  
  await page.goto(filePath, { waitUntil: 'networkidle0' });
  
  await page.pdf({
    path: 'Manual-Utilizare-ScrewFast.pdf',
    format: 'A4',
    margin: { top: '20px', right: '20px', bottom: '20px', left: '20px' },
    printBackground: true
  });
  
  await browser.close();
  console.log('PDF generated successfully!');
})();
