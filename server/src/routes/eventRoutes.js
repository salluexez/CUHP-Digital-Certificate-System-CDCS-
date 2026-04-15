const express = require("express");
const {
  eventValidation,
  eventIdValidation,
  createEvent,
  listEvents,
  getEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");
const { requireAuth } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validateMiddleware");

const router = express.Router();

router.use(requireAuth);
router.route("/").get(listEvents).post(eventValidation, validate, createEvent);
router
  .route("/:id")
  .get(eventIdValidation, validate, getEvent)
  .put(eventIdValidation, eventValidation, validate, updateEvent)
  .delete(eventIdValidation, validate, deleteEvent);

module.exports = router;
