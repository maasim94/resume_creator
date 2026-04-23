const puppeteer = require('puppeteer');
const path = require('path');

async function generatePDF() {
    console.log('Starting PDF generation...');
    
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
        
        // Set page size and margins
        await page.setViewport({ width: 1200, height: 1600 });
        
        // Load the HTML file
        const htmlPath = path.join(__dirname, 'resume_deutsch_clean.html');
        const fileUrl = `file://${htmlPath}`;
        
        console.log(`Loading HTML file: ${fileUrl}`);
        await page.goto(fileUrl, { 
            waitUntil: 'networkidle0',
            timeout: 30000 
        });

        // Wait for fonts and styles to load
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generate PDF
        const pdfPath = path.join(__dirname, 'Muhammad_Arslan_Asim_Lebenslauf_Deutsch_Clean.pdf');
        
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

        console.log(`✅ PDF generated successfully: ${pdfPath}`);
        return pdfPath;

    } catch (error) {
        console.error('❌ Error generating PDF:', error);
        throw error;
    } finally {
        await browser.close();
    }
}

// Run the PDF generation
if (require.main === module) {
    generatePDF()
        .then((pdfPath) => {
            console.log(`\n🎉 Resume PDF created successfully!`);
            console.log(`📁 Location: ${pdfPath}`);
            console.log(`\n📋 Resume Summary:`);
            console.log(`   • 2-page professional resume`);
            console.log(`   • Based on portfolio.md content`);
            console.log(`   • Clean, modern design`);
            console.log(`   • ATS-friendly format`);
            console.log(`   • Print-optimized layout`);
        })
        .catch((error) => {
            console.error('Failed to generate PDF:', error);
            process.exit(1);
        });
}

module.exports = { generatePDF };
