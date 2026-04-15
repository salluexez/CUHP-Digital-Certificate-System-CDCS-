const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const certificateRoutes = require("./routes/certificateRoutes");
const verifyRoutes = require("./routes/verifyRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { generatedRoot } = require("./services/storageService");
const { success } = require("./utils/apiResponse");

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.resolve(generatedRoot)));

app.get("/api/health", (_req, res) =>
  success(res, 200, "CDCS API is healthy.", { status: "ok" }),
);

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/verify", verifyRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
