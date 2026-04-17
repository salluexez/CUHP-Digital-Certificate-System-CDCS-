const { body, param, query } = require("express-validator");
const Certificate = require("../models/Certificate");
const { generateCertificates, buildDashboardSummary } = require("../services/certificateService");
const { success } = require("../utils/apiResponse");
const { getAllTemplates } = require("../constants/certificateTemplates");

const generateCertificatesValidation = [
  body("eventId").isMongoId().withMessage("Valid event id is required."),
  body("recipients").isArray({ min: 1 }).withMessage("At least one recipient is required."),
  body("recipients.*.recipientName").notEmpty().withMessage("Recipient name is required."),
  body("templateType")
    .optional()
    .isIn(["modern", "formal", "minimal", "professional", "vibrant"])
    .withMessage("Valid template type is required."),
];

const certificateQueryValidation = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be at least 1."),
];

async function generate(req, res, next) {
  try {
    const certificates = await generateCertificates({
      adminId: req.user._id,
      eventId: req.body.eventId,
      recipients: req.body.recipients,
      templateType: req.body.templateType || "modern",
    });

    return success(res, 201, "Certificates generated.", { certificates });
  } catch (error) {
    next(error);
  }
}

async function listCertificates(req, res, next) {
  try {
    const page = Number(req.query.page || 1);
    const limit = 10;
    const filters = {};

    if (req.query.eventId) {
      filters.eventId = req.query.eventId;
    }

    if (req.query.status) {
      filters.status = req.query.status;
    }

    if (req.query.search) {
      filters.$or = [
        { recipientName: { $regex: req.query.search, $options: "i" } },
        { certificateId: { $regex: req.query.search, $options: "i" } },
      ];
    }

    const [certificates, total] = await Promise.all([
      Certificate.find(filters)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Certificate.countDocuments(filters),
    ]);

    return success(res, 200, "Certificates loaded.", {
      certificates,
      pagination: {
        page,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
}

async function getCertificate(req, res, next) {
  try {
    const certificate = await Certificate.findById(req.params.id).lean();

    if (!certificate) {
      const error = new Error("Certificate not found.");
      error.statusCode = 404;
      throw error;
    }

    return success(res, 200, "Certificate loaded.", { certificate });
  } catch (error) {
    next(error);
  }
}

async function getCertificatesByEvent(req, res, next) {
  try {
    const certificates = await Certificate.find({ eventId: req.params.eventId })
      .sort({ createdAt: -1 })
      .lean();

    return success(res, 200, "Certificates loaded.", { certificates });
  } catch (error) {
    next(error);
  }
}

async function revokeCertificate(req, res, next) {
  try {
    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      {
        status: "revoked",
        revokedAt: new Date(),
        revokedReason: req.body.reason || "Revoked by admin",
      },
      { new: true },
    );

    if (!certificate) {
      const error = new Error("Certificate not found.");
      error.statusCode = 404;
      throw error;
    }

    return success(res, 200, "Certificate revoked.", { certificate });
  } catch (error) {
    next(error);
  }
}

async function dashboardSummary(_req, res, next) {
  try {
    const summary = await buildDashboardSummary();
    return success(res, 200, "Dashboard summary loaded.", summary);
  } catch (error) {
    next(error);
  }
}

async function getTemplates(_req, res, next) {
  try {
    const templates = getAllTemplates();
    return success(res, 200, "Templates loaded.", { templates });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  generateCertificatesValidation,
  certificateQueryValidation,
  generate,
  listCertificates,
  getCertificate,
  getCertificatesByEvent,
  revokeCertificate,
  dashboardSummary,
  getTemplates,
};
