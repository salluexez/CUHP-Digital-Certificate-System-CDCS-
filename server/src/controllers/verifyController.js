const Certificate = require("../models/Certificate");
const { success } = require("../utils/apiResponse");

function toPublicPayload(certificate) {
  return {
    certificateId: certificate.certificateId,
    recipientName: certificate.recipientName,
    recipientDepartment: certificate.recipientDepartment,
    eventTitle: certificate.eventTitle,
    issueDate: certificate.issueDate,
    status: certificate.status,
    pdfUrl: certificate.pdfUrl,
  };
}

async function verifyCertificate(req, res, next) {
  try {
    const certificateId = req.params.certificateId || req.query.certificateId;

    if (!certificateId) {
      const error = new Error("certificateId is required.");
      error.statusCode = 400;
      throw error;
    }

    const certificate = await Certificate.findOne({ certificateId }).lean();

    if (!certificate) {
      return success(res, 404, "Certificate not found.", {
        status: "not_found",
        certificate: null,
      });
    }

    return success(res, 200, "Certificate verified.", {
      status: certificate.status,
      certificate: toPublicPayload(certificate),
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { verifyCertificate };
