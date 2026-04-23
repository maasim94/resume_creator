const puppeteer = require('puppeteer');
const path = require('path');

async function generatePDF(htmlFile, pdfFile) {
    const browser = await puppeteer.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-web-security',
            '--allow-file-access-from-files',
            '--enable-local-file-accesses'
        ]
    });

    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1200, height: 1600 });

        const fileUrl = `file://${path.join(__dirname, htmlFile)}`;
        console.log(`Loading: ${fileUrl}`);
        await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });
        await new Promise(resolve => setTimeout(resolve, 2000));

        const pdfPath = path.join(__dirname, pdfFile);
        await page.pdf({
            path: pdfPath,
            format: 'A4',
            margin: { top: '0.5in', right: '0.5in', bottom: '0.5in', left: '0.5in' },
            printBackground: true,
            preferCSSPageSize: false,
            displayHeaderFooter: false
        });

        console.log(`✅ PDF created: ${pdfPath}`);
    } finally {
        await browser.close();
    }
}

(async () => {
    console.log('Generating Sadaf Siddique resumes...\n');

    await generatePDF('resume_sadaf_en.html', 'Sadaf_Siddique_Resume_EN.pdf');
    await generatePDF('resume_sadaf_de.html', 'Sadaf_Siddique_Lebenslauf_DE.pdf');

    console.log('\n🎉 Both PDFs generated successfully!');
    console.log('   • Sadaf_Siddique_Resume_EN.pdf');
    console.log('   • Sadaf_Siddique_Lebenslauf_DE.pdf');
})().catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
});
