const puppeteer = require('puppeteer');
const path = require('path');

async function generatePDF() {
    console.log('PDF-Erstellung gestartet...');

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

        const htmlPath = path.join(__dirname, 'resume_deutsch.html');
        const fileUrl = `file://${htmlPath}`;

        console.log(`HTML-Datei wird geladen: ${fileUrl}`);
        await page.goto(fileUrl, {
            waitUntil: 'networkidle0',
            timeout: 30000
        });

        // Schriftarten und Styles laden lassen
        await new Promise(resolve => setTimeout(resolve, 2000));

        const pdfPath = path.join(__dirname, 'Muhammad_Arslan_Asim_Lebenslauf_Deutsch.pdf');

        await page.pdf({
            path: pdfPath,
            format: 'A4',
            margin: {
                top: '0.5in',
                right: '0.5in',
                bottom: '0.5in',
                left: '0.5in'
            },
            printBackground: true,
            preferCSSPageSize: false,
            displayHeaderFooter: false
        });

        console.log(`✅ PDF erfolgreich erstellt: ${pdfPath}`);
        return pdfPath;

    } catch (error) {
        console.error('❌ Fehler bei der PDF-Erstellung:', error);
        throw error;
    } finally {
        await browser.close();
    }
}

if (require.main === module) {
    generatePDF()
        .then((pdfPath) => {
            console.log(`\n🎉 Lebenslauf-PDF erfolgreich erstellt!`);
            console.log(`📁 Speicherort: ${pdfPath}`);
        })
        .catch((error) => {
            console.error('PDF-Erstellung fehlgeschlagen:', error);
            process.exit(1);
        });
}

module.exports = { generatePDF };
