const Certificate = require("../models/Certificate");

function formatDateStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

async function generateCertificateId(now = new Date()) {
  const stamp = formatDateStamp(now);
  const count = await Certificate.countDocuments({
    certificateId: { $regex: `^CDCS-${stamp}-` },
  });

  const sequence = String(count + 1).padStart(4, "0");
  return `CDCS-${stamp}-${sequence}`;
}

module.exports = { generateCertificateId, formatDateStamp };
