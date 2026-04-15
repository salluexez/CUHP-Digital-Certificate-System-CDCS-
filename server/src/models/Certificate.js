const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    eventTitle: {
      type: String,
      required: true,
    },
    recipientName: {
      type: String,
      required: true,
    },
    recipientEmail: {
      type: String,
      default: "",
    },
    recipientDepartment: {
      type: String,
      default: "",
    },
    recipientRollNo: {
      type: String,
      default: "",
    },
    issueDate: {
      type: Date,
      required: true,
    },
    verificationUrl: {
      type: String,
      required: true,
    },
    qrCodePath: {
      type: String,
      required: true,
    },
    qrCodeUrl: {
      type: String,
      required: true,
    },
    pdfPath: {
      type: String,
      required: true,
    },
    pdfUrl: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["valid", "revoked"],
      default: "valid",
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
    revokedAt: Date,
    revokedReason: String,
  },
  {
    timestamps: true,
  },
);

certificateSchema.index(
  { eventId: 1, recipientEmail: 1, recipientRollNo: 1 },
  { name: "event_recipient_lookup" },
);

module.exports = mongoose.model("Certificate", certificateSchema);
