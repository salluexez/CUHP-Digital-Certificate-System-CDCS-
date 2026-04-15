const QRCode = require("qrcode");

async function generateQrPngBuffer(content) {
  return QRCode.toBuffer(content, {
    type: "png",
    width: 320,
    margin: 1,
  });
}

module.exports = { generateQrPngBuffer };
