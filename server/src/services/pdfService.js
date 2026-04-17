const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");

function drawCenteredText(page, text, size, y, font, color) {
  const width = page.getWidth();
  const textWidth = font.widthOfTextAtSize(text, size);
  page.drawText(text, {
    x: (width - textWidth) / 2,
    y,
    size,
    font,
    color,
  });
}

async function generateCertificatePdf({
  certificateId,
  event,
  issueDate,
  qrImageBytes,
  recipient,
}) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([1190, 842]);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const qrImage = await pdfDoc.embedPng(qrImageBytes);

  const colors = {
    primary: rgb(76 / 255, 93 / 255, 137 / 255),
    primaryDim: rgb(64 / 255, 81 / 255, 124 / 255),
    text: rgb(43 / 255, 52 / 255, 55 / 255),
    muted: rgb(88 / 255, 96 / 255, 100 / 255),
    surface: rgb(248 / 255, 249 / 255, 250 / 255),
    highlight: rgb(197 / 255, 212 / 255, 255 / 255),
  };

  page.drawRectangle({
    x: 0,
    y: 0,
    width: page.getWidth(),
    height: page.getHeight(),
    color: colors.surface,
  });

    page.drawRectangle({
      x: 72,
      y: 72,
      width: page.getWidth() - 144,
      height: page.getHeight() - 144,
      color: rgb(1, 1, 1),
    });

    page.drawRectangle({
      x: 72,
      y: 72,
      width: 14,
      height: page.getHeight() - 144,
      color: colors.highlight,
    });

    page.drawRectangle({
      x: 86,
      y: page.getHeight() - 140,
      width: page.getWidth() - 172,
      height: 10,
      color: colors.primary,
    });

  drawCenteredText(page, "CENTRAL UNIVERSITY OF HIMACHAL PRADESH", 24, 728, boldFont, colors.primaryDim);
  drawCenteredText(page, "Digital Certificate of Participation", 34, 658, boldFont, colors.text);
  drawCenteredText(page, "This certifies that", 18, 612, regularFont, colors.muted);
  drawCenteredText(page, recipient.recipientName, 40, 556, boldFont, colors.primary);
  drawCenteredText(
    page,
    `has successfully participated in ${event.title}`,
    20,
    504,
    regularFont,
    colors.text,
  );
  drawCenteredText(
    page,
    `Organized by ${event.organizer} on ${new Date(event.eventDate).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })} at ${event.venue}`,
    16,
    468,
    regularFont,
    colors.muted,
  );

  page.drawImage(qrImage, {
    x: 920,
    y: 106,
    width: 160,
    height: 160,
  });

  page.drawText(`Certificate ID: ${certificateId}`, {
    x: 110,
    y: 150,
    size: 16,
    font: boldFont,
    color: colors.text,
  });

  page.drawText(`Issued on: ${new Date(issueDate).toLocaleDateString("en-IN")}`, {
    x: 110,
    y: 124,
    size: 14,
    font: regularFont,
    color: colors.muted,
  });

  page.drawText("Authorized Signatory", {
    x: 770,
    y: 124,
    size: 16,
    font: regularFont,
    color: colors.text,
  });

  page.drawLine({
    start: { x: 760, y: 152 },
    end: { x: 1040, y: 152 },
    thickness: 1,
    color: colors.primaryDim,
  });

  return pdfDoc.save();
}

module.exports = { generateCertificatePdf };
