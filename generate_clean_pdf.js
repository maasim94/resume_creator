const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    const htmlPath = path.resolve(__dirname, 'resume.html');
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

    await page.pdf({
        path: 'Muhammad_Arslan_Asim_Resume_Puppeteer_Clean.pdf',
        format: 'A4',
        printBackground: true,
        displayHeaderFooter: false,
        margin: {
            top: '0.5in',
            bottom: '0.5in',
            left: '0.3in',
            right: '0.3in'
        },
        preferCSSPageSize: true
    });

    console.log('Clean PDF generated successfully with Puppeteer!');
    await browser.close();
})();
