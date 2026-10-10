const PDFDocument = require('pdfkit');

/**
 * Generate a Course Completion Certificate PDF stream/buffer.
 * @param {Object} options
 * @param {string} options.userName
 * @param {string} options.courseTitle
 * @param {string} [options.completionDate]
 * @param {string} [options.certId]
 * @returns {Promise<Buffer>}
 */
function generateCertificateBuffer({ userName, courseTitle, completionDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), certId = 'CERT-' + Math.random().toString(36).substring(2, 9).toUpperCase() }) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        layout: 'landscape',
        size: 'A4',
        margins: { top: 40, bottom: 40, left: 40, right: 40 }
      });

      const buffers = [];
      doc.on('data', chunk => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', err => reject(err));

      // Draw ornamental border
      doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40)
         .lineWidth(4)
         .strokeColor('#2D3748')
         .stroke();

      doc.rect(26, 26, doc.page.width - 52, doc.page.height - 52)
         .lineWidth(1.5)
         .strokeColor('#D97706') // Amber gold accent
         .stroke();

      // Certificate Header
      doc.moveDown(2);
      doc.fontSize(16)
         .fillColor('#D97706')
         .text('INKWELL ACADEMY OF WRITING & PUBLISHING', { align: 'center', characterSpacing: 2 });

      doc.moveDown(0.5);
      doc.fontSize(32)
         .fillColor('#1A202C')
         .text('Certificate of Completion', { align: 'center', underline: false });

      doc.moveDown(0.8);
      doc.fontSize(14)
         .fillColor('#4A5568')
         .text('This is proudly presented to', { align: 'center' });

      // Student Name
      doc.moveDown(0.8);
      doc.fontSize(28)
         .fillColor('#2B6CB0')
         .text(userName, { align: 'center' });

      // Course details
      doc.moveDown(0.8);
      doc.fontSize(14)
         .fillColor('#4A5568')
         .text('for successfully completing the comprehensive professional course', { align: 'center' });

      doc.moveDown(0.5);
      doc.fontSize(20)
         .fillColor('#1A202C')
         .text(`"${courseTitle}"`, { align: 'center' });

      // Date and verification
      doc.moveDown(2);
      const bottomY = doc.y;

      doc.fontSize(11)
         .fillColor('#718096')
         .text(`Issued Date: ${completionDate}`, 60, bottomY, { width: 300, align: 'left' });

      doc.fontSize(11)
         .fillColor('#718096')
         .text(`Certificate ID: ${certId}`, 60, bottomY + 16, { width: 300, align: 'left' });

      doc.fontSize(12)
         .fillColor('#1A202C')
         .text('Inkwell Academic Board', doc.page.width - 360, bottomY, { width: 300, align: 'right' });

      doc.fontSize(10)
         .fillColor('#718096')
         .text('Verified Digital Credential', doc.page.width - 360, bottomY + 16, { width: 300, align: 'right' });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { generateCertificateBuffer };
