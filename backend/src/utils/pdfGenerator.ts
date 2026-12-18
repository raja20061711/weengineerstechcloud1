import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';

export interface LetterPDFOptions {
  referenceNumber: string;
  title: string;
  date: Date | string;
  recipientName: string;
  recipientDesignation?: string;
  recipientAddress?: string;
  subject: string;
  bodyParagraphs: string[];
  signatoryName: string;
  signatoryDesignation: string;
  companyName?: string;
}

export interface CertificatePDFOptions {
  certificateId: string;
  recipientName: string;
  type: string;
  title: string;
  role: string;
  startDate?: Date | string;
  completionDate: Date | string;
  issueDate: Date | string;
  verificationUrl: string;
  signatoryName: string;
  signatoryDesignation: string;
  companyName?: string;
  templateId?: string;
  customBackgroundImage?: string;
}

export interface InvoicePDFOptions {
  invoiceNumber: string;
  issueDate: Date | string;
  dueDate: Date | string;
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  clientAddress?: string;
  items: { description: string; quantity: number; unitPrice: number; total: number }[];
  subtotal: number;
  taxPercent: number;
  taxAmount: number;
  discountAmount?: number;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status: string;
  notes?: string;
}

const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

/**
 * Generate Official Company Letter (Appointment, Offer, Joining, Experience, etc.)
 */
export const generateLetterPDF = async (opts: LetterPDFOptions): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks: Buffer[] = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', (err) => reject(err));

    const companyName = opts.companyName || 'WEENGINEERSTECH';

    // Header Letterhead
    doc.fillColor('#10243A').fontSize(18).font('Helvetica-Bold').text(companyName, 50, 45);
    doc
      .fillColor('#64748B')
      .fontSize(9)
      .font('Helvetica')
      .text('Corporate Engineering & Technology Solutions | contact@weengineers.tech', 50, 68);

    doc.strokeColor('#E2E8F0').lineWidth(1.5).moveTo(50, 88).lineTo(545, 88).stroke();

    // Reference and Date
    doc.fillColor('#172033').fontSize(9).font('Helvetica-Bold').text(`Ref: ${opts.referenceNumber}`, 50, 105);
    doc.fontSize(9).font('Helvetica').text(`Date: ${formatDate(opts.date)}`, 400, 105, { align: 'right' });

    // Recipient
    let curY = 135;
    doc.fillColor('#172033').fontSize(10).font('Helvetica-Bold').text('To,', 50, curY);
    curY += 15;
    doc.text(opts.recipientName, 50, curY);
    if (opts.recipientDesignation) {
      curY += 14;
      doc.font('Helvetica').text(opts.recipientDesignation, 50, curY);
    }
    if (opts.recipientAddress) {
      curY += 14;
      doc.font('Helvetica').text(opts.recipientAddress, 50, curY);
    }

    // Subject
    curY += 28;
    doc.fillColor('#10243A').fontSize(11).font('Helvetica-Bold').text(`SUBJECT: ${opts.subject.toUpperCase()}`, 50, curY);

    // Body Paragraphs
    curY += 24;
    doc.fillColor('#172033').fontSize(10).font('Helvetica');

    for (const paragraph of opts.bodyParagraphs) {
      doc.text(paragraph, 50, curY, {
        align: 'justify',
        lineGap: 4,
        width: 495,
      });
      curY = doc.y + 14;
    }

    // Signatory block
    curY = Math.max(curY + 25, 660);
    doc.fillColor('#172033').fontSize(10).font('Helvetica-Bold').text('Sincerely,', 50, curY);
    curY += 15;
    doc.text(`For ${companyName}`, 50, curY);
    curY += 35;
    doc.text(opts.signatoryName, 50, curY);
    curY += 14;
    doc.fillColor('#64748B').fontSize(9).font('Helvetica').text(opts.signatoryDesignation, 50, curY);

    // Footer
    doc.strokeColor('#E2E8F0').lineWidth(0.8).moveTo(50, 770).lineTo(545, 770).stroke();
    doc
      .fillColor('#94A3B8')
      .fontSize(8)
      .font('Helvetica')
      .text('This is an official computer-generated document issued by WEENGINEERSTECH.', 50, 780, {
        align: 'center',
        width: 495,
      });

    doc.end();
  });
};

/**
 * Generate Verified Certificate PDF with Embedded QR Code
 */
export const generateCertificatePDF = async (opts: CertificatePDFOptions): Promise<Buffer> => {
  return new Promise(async (resolve, reject) => {
    try {
      // Landscape A4: 841.89 x 595.28 points
      const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 40 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err) => reject(err));

      const companyName = opts.companyName || 'WEENGINEERSTECH';

      // Generate QR Code buffer for verification
      const qrBuffer = await QRCode.toBuffer(opts.verificationUrl, {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: 90,
      });

      // If a pre-designed custom certificate template is uploaded, render it cleanly
      // at full opacity and place ONLY the dynamic fields into the template's slots.
      const customBgMatch = opts.customBackgroundImage
        ? /^data:image\/(png|jpe?g);base64,(.+)$/i.exec(opts.customBackgroundImage.trim())
        : null;

      if (customBgMatch) {
        try {
          const bgBuffer = Buffer.from(customBgMatch[2], 'base64');
          doc.image(bgBuffer, 0, 0, { width: 841.89, height: 595.28 });

          // Recipient Name (blank box 1)
          doc.fillColor('#10243A').fontSize(20).font('Helvetica-Bold').text(opts.recipientName, 126, 214, {
            width: 590,
            align: 'center',
          });

          // Role (blank box 2)
          doc.fillColor('#10243A').fontSize(12).font('Helvetica-Bold').text(opts.role, 168, 291, {
            width: 505,
            align: 'center',
          });

          // Project / Program Title (blank box 3)
          doc.fillColor('#10243A').fontSize(11.5).font('Helvetica-Bold').text(opts.title, 100, 353, {
            width: 640,
            align: 'center',
          });

          // Bottom metadata boxes: Start Date, Completion Date, Certificate ID
          doc.fillColor('#10243A').fontSize(9).font('Helvetica-Bold');
          if (opts.startDate) {
            doc.text(formatDate(opts.startDate), 76, 503, { width: 135, align: 'center' });
          }
          doc.text(formatDate(opts.completionDate), 238, 503, { width: 138, align: 'center' });
          doc.text(opts.certificateId, 398, 503, { width: 158, align: 'center' });

          // QR Code cleanly between Certificate ID and Signatory
          doc.image(qrBuffer, 562, 464, { width: 48, height: 48 });

          // Authorized Signatory & Designation above signature line
          doc.fillColor('#10243A').fontSize(11).font('Helvetica-BoldOblique').text(opts.signatoryName, 616, 472, {
            width: 162,
            align: 'center',
          });
          doc.fillColor('#475569').fontSize(8).font('Helvetica').text(opts.signatoryDesignation, 616, 488, {
            width: 162,
            align: 'center',
          });

          doc.end();
          return;
        } catch {
          // Fall through to built-in vector layout if custom image buffer fails
        }
      }

      // Decorative Borders (Cyber Gold or Classic Navy depending on templateId)
      const isGoldTemplate = opts.templateId === 'cyber-gold';
      const primaryStroke = isGoldTemplate ? '#B87319' : '#10243A';
      const accentStroke = isGoldTemplate ? '#D4972C' : '#2563EB';
      doc.rect(25, 25, 792, 545).lineWidth(2).strokeColor(primaryStroke).stroke();
      doc.rect(32, 32, 778, 531).lineWidth(0.75).strokeColor(accentStroke).stroke();

      // Top Header
      doc.fillColor('#10243A').fontSize(26).font('Helvetica-Bold').text(companyName, 50, 60, {
        align: 'center',
      });
      doc
        .fillColor('#64748B')
        .fontSize(10)
        .font('Helvetica')
        .text('EXCELLENCE IN SOFTWARE ENGINEERING & DIGITAL INNOVATION', 50, 92, {
          align: 'center',
          characterSpacing: 2,
        });

      // Certificate Title
      doc.fillColor(accentStroke).fontSize(20).font('Helvetica-Bold').text(opts.type.toUpperCase(), 50, 135, {
        align: 'center',
      });

      // Presentation line
      doc
        .fillColor('#475569')
        .fontSize(12)
        .font('Helvetica-Oblique')
        .text('This is proudly presented to', 50, 175, {
          align: 'center',
        });

      // Recipient Name
      doc.fillColor('#10243A').fontSize(28).font('Helvetica-Bold').text(opts.recipientName, 50, 205, {
        align: 'center',
      });

      // Underline recipient
      const nameWidth = doc.widthOfString(opts.recipientName);
      const startX = (842 - nameWidth) / 2;
      doc.strokeColor('#2563EB').lineWidth(1.5).moveTo(startX - 20, 240).lineTo(startX + nameWidth + 20, 240).stroke();

      // Statement
      let descText = `for successfully serving as ${opts.role} and demonstrating exemplary technical competence and commitment on "${opts.title}".`;
      if (opts.startDate) {
        descText += ` The engagement was completed from ${formatDate(opts.startDate)} to ${formatDate(opts.completionDate)}.`;
      } else {
        descText += ` Successfully concluded on ${formatDate(opts.completionDate)}.`;
      }

      doc.fillColor('#1E293B').fontSize(12).font('Helvetica').text(descText, 100, 260, {
        align: 'center',
        width: 642,
        lineGap: 5,
      });

      // Place QR code on bottom left
      doc.image(qrBuffer, 70, 420, { width: 85, height: 85 });
      doc.fillColor('#64748B').fontSize(8).font('Helvetica').text('Scan to Verify', 70, 510, { width: 85, align: 'center' });

      // Certificate ID & Issue Date in Center
      doc.fillColor('#10243A').fontSize(9).font('Helvetica-Bold').text(`Certificate ID: ${opts.certificateId}`, 220, 450, { align: 'center', width: 400 });
      doc.fontSize(8).font('Helvetica').text(`Issued Date: ${formatDate(opts.issueDate)}`, 220, 465, { align: 'center', width: 400 });
      doc.fontSize(7).font('Helvetica').text(`Verify Online: ${opts.verificationUrl}`, 220, 480, { align: 'center', width: 400 });

      // Signatory on Right
      doc.strokeColor('#94A3B8').lineWidth(1).moveTo(630, 485).lineTo(760, 485).stroke();
      doc.fillColor('#10243A').fontSize(10).font('Helvetica-Bold').text(opts.signatoryName, 610, 492, { width: 170, align: 'center' });
      doc.fillColor('#64748B').fontSize(8).font('Helvetica').text(opts.signatoryDesignation, 610, 506, { width: 170, align: 'center' });
      doc.fontSize(8).font('Helvetica').text(companyName, 610, 518, { width: 170, align: 'center' });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Generate Professional Business Invoice PDF
 */
export const generateInvoicePDF = async (opts: InvoicePDFOptions): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks: Buffer[] = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', (err) => reject(err));

    // Top Header
    doc.fillColor('#10243A').fontSize(20).font('Helvetica-Bold').text('WEENGINEERSTECH', 50, 45);
    doc.fontSize(9).font('Helvetica').fillColor('#64748B').text('Custom Software & Enterprise Web Architecture', 50, 70);

    // Invoice Title on Right
    doc.fillColor('#2563EB').fontSize(22).font('Helvetica-Bold').text('INVOICE', 350, 45, { align: 'right' });
    doc.fillColor('#172033').fontSize(9).font('Helvetica-Bold').text(`Invoice #: ${opts.invoiceNumber}`, 350, 72, { align: 'right' });
    doc.font('Helvetica').text(`Issue Date: ${formatDate(opts.issueDate)}`, 350, 85, { align: 'right' });
    doc.text(`Due Date: ${formatDate(opts.dueDate)}`, 350, 98, { align: 'right' });
    doc.fillColor(opts.status === 'Paid' ? '#15803D' : '#B45309').font('Helvetica-Bold').text(`Status: ${opts.status.toUpperCase()}`, 350, 111, { align: 'right' });

    // Divider
    doc.strokeColor('#E2E8F0').lineWidth(1).moveTo(50, 130).lineTo(545, 130).stroke();

    // Bill To
    doc.fillColor('#10243A').fontSize(10).font('Helvetica-Bold').text('BILLED TO:', 50, 145);
    doc.fillColor('#172033').fontSize(10).font('Helvetica-Bold').text(opts.clientName, 50, 160);
    if (opts.clientCompany) {
      doc.font('Helvetica').text(opts.clientCompany, 50, 174);
    }
    doc.font('Helvetica').text(opts.clientEmail, 50, 188);
    if (opts.clientAddress) {
      doc.text(opts.clientAddress, 50, 202);
    }

    // Line Items Table Header
    const tableTop = 230;
    doc.rect(50, tableTop, 495, 24).fill('#10243A');
    doc.fillColor('#FFFFFF').fontSize(9).font('Helvetica-Bold');
    doc.text('DESCRIPTION', 60, tableTop + 7);
    doc.text('QTY', 330, tableTop + 7, { width: 40, align: 'center' });
    doc.text('RATE (₹)', 380, tableTop + 7, { width: 70, align: 'right' });
    doc.text('AMOUNT (₹)', 460, tableTop + 7, { width: 75, align: 'right' });

    let itemY = tableTop + 24;
    doc.fillColor('#172033').fontSize(9).font('Helvetica');

    for (let i = 0; i < opts.items.length; i++) {
      const item = opts.items[i];
      const rowBg = i % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
      doc.rect(50, itemY, 495, 22).fill(rowBg);

      doc.fillColor('#172033');
      doc.text(item.description, 60, itemY + 6, { width: 260 });
      doc.text(String(item.quantity), 330, itemY + 6, { width: 40, align: 'center' });
      doc.text(item.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 }), 380, itemY + 6, { width: 70, align: 'right' });
      doc.text(item.total.toLocaleString('en-IN', { minimumFractionDigits: 2 }), 460, itemY + 6, { width: 75, align: 'right' });

      itemY += 22;
    }

    doc.strokeColor('#E2E8F0').lineWidth(1).moveTo(50, itemY).lineTo(545, itemY).stroke();

    // Summary Totals
    const summaryTop = itemY + 15;
    const summaryX = 340;
    const valueX = 450;

    doc.fontSize(9).font('Helvetica');
    doc.text('Subtotal:', summaryX, summaryTop);
    doc.text(`₹${opts.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, valueX, summaryTop, { width: 85, align: 'right' });

    doc.text(`GST / Tax (${opts.taxPercent}%):`, summaryX, summaryTop + 16);
    doc.text(`₹${opts.taxAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, valueX, summaryTop + 16, { width: 85, align: 'right' });

    if (opts.discountAmount && opts.discountAmount > 0) {
      doc.text('Discount:', summaryX, summaryTop + 32);
      doc.text(`-₹${opts.discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, valueX, summaryTop + 32, { width: 85, align: 'right' });
    }

    const totalY = summaryTop + (opts.discountAmount && opts.discountAmount > 0 ? 52 : 36);
    doc.rect(summaryX - 10, totalY - 4, 215, 24).fill('#F1F5F9');
    doc.fillColor('#10243A').fontSize(10).font('Helvetica-Bold');
    doc.text('Total Amount:', summaryX, totalY + 2);
    doc.text(`₹${opts.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, valueX, totalY + 2, { width: 85, align: 'right' });

    const balanceY = totalY + 30;
    doc.fillColor('#64748B').fontSize(9).font('Helvetica');
    doc.text('Amount Paid:', summaryX, balanceY);
    doc.text(`₹${opts.paidAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, valueX, balanceY, { width: 85, align: 'right' });

    doc.fillColor('#B91C1C').font('Helvetica-Bold');
    doc.text('Balance Due:', summaryX, balanceY + 16);
    doc.text(`₹${opts.balanceAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, valueX, balanceY + 16, { width: 85, align: 'right' });

    // Payment / Bank Transfer Notes
    doc.fillColor('#10243A').fontSize(9).font('Helvetica-Bold').text('Payment Instructions & Terms:', 50, summaryTop);
    doc
      .fillColor('#64748B')
      .fontSize(8)
      .font('Helvetica')
      .text('1. Payment is due within the terms specified on the invoice.', 50, summaryTop + 14)
      .text('2. Wire transfer / NEFT / RTGS details available on demand.', 50, summaryTop + 26)
      .text('3. Inquiries regarding this invoice should be directed to finance@weengineers.tech.', 50, summaryTop + 38);

    if (opts.notes) {
      doc.text(`Note: ${opts.notes}`, 50, summaryTop + 54, { width: 260 });
    }

    doc.end();
  });
};

