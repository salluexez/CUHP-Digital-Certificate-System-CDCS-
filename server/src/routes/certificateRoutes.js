const express = require("express");
const {
  generateCertificatesValidation,
  certificateQueryValidation,
  generate,
  listCertificates,
  getCertificate,
  getCertificatesByEvent,
  revokeCertificate,
  dashboardSummary,
} = require("../controllers/certificateController");
const { requireAuth } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validateMiddleware");

const router = express.Router();

router.use(requireAuth);
router.get("/dashboard-summary", dashboardSummary);
router.post("/generate", generateCertificatesValidation, validate, generate);
router.get("/", certificateQueryValidation, validate, listCertificates);
router.get("/event/:eventId", getCertificatesByEvent);
router.get("/:id", getCertificate);
router.patch("/:id/revoke", revokeCertificate);

module.exports = router;
