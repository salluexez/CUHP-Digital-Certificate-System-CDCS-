const Event = require("../models/Event");
const Certificate = require("../models/Certificate");
const env = require("../config/env");
const { generateCertificateId } = require("../utils/generateCertificateId");
const { generateQrPngBuffer } = require("./qrService");
const { generateCertificatePdf } = require("./pdfService");
const { uploadToSupabase } = require("./storageService");

function normalizeRecipient(recipient) {
  return {
    recipientName: (recipient.recipientName || "").trim(),
    recipientEmail: (recipient.recipientEmail || "").trim().toLowerCase(),
    recipientDepartment: (recipient.recipientDepartment || "").trim(),
    recipientRollNo: (recipient.recipientRollNo || "").trim(),
  };
}

function validateRecipient(recipient) {
  return Boolean(
    recipient.recipientName &&
      (recipient.recipientEmail || recipient.recipientRollNo),
  );
}

async function generateCertificates({ adminId, eventId, recipients, templateType = "modern" }) {
  const event = await Event.findById(eventId);

  if (!event) {
    const error = new Error("Event not found.");
    error.statusCode = 404;
    throw error;
  }

  const generated = [];

  for (const rawRecipient of recipients) {
    const recipient = normalizeRecipient(rawRecipient);

    if (!validateRecipient(recipient)) {
      continue;
    }

    const duplicate = await Certificate.findOne({
      eventId,
      $or: [
        recipient.recipientEmail
          ? { recipientEmail: recipient.recipientEmail }
          : null,
        recipient.recipientRollNo
          ? { recipientRollNo: recipient.recipientRollNo }
          : null,
      ].filter(Boolean),
      status: "valid",
    });

    if (duplicate) {
      continue;
    }

    const certificateId = await generateCertificateId();
    const verificationUrl = `${env.frontendVerifyBaseUrl}?certificateId=${certificateId}`;
    const qrBuffer = await generateQrPngBuffer(verificationUrl);
    const issueDate = new Date();
    const pdfBytes = await generateCertificatePdf({
      certificateId,
      event,
      issueDate,
      qrImageBytes: qrBuffer,
      recipient,
      templateType,
    });

    const qrAsset = await uploadToSupabase(
      env.supabaseBucketQrs,
      `certificates/${eventId}/${certificateId}.png`,
      Buffer.from(qrBuffer),
      "image/png",
    );

    const pdfAsset = await uploadToSupabase(
      env.supabaseBucketPdfs,
      `certificates/${eventId}/${certificateId}.pdf`,
      Buffer.from(pdfBytes),
      "application/pdf",
    );

    const certificate = await Certificate.create({
      certificateId,
      eventId,
      eventTitle: event.title,
      recipientName: recipient.recipientName,
      recipientEmail: recipient.recipientEmail,
      recipientDepartment: recipient.recipientDepartment,
      recipientRollNo: recipient.recipientRollNo,
      issueDate,
      verificationUrl,
      qrCodePath: qrAsset.path,
      qrCodeUrl: qrAsset.url,
      pdfPath: pdfAsset.path,
      pdfUrl: pdfAsset.url,
      generatedBy: adminId,
      templateType,
    });

    generated.push(certificate);
  }

  return generated;
}

async function buildDashboardSummary() {
  const [totalEvents, totalCertificates, recentCertificates] = await Promise.all([
    Event.countDocuments(),
    Certificate.countDocuments(),
    Certificate.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  return {
    totalEvents,
    totalCertificates,
    recentCertificates,
  };
}

module.exports = { generateCertificates, buildDashboardSummary };
