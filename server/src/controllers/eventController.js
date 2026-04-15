const { body, param } = require("express-validator");
const Event = require("../models/Event");
const { success } = require("../utils/apiResponse");

const eventValidation = [
  body("title").notEmpty().withMessage("Title is required."),
  body("organizer").notEmpty().withMessage("Organizer is required."),
  body("venue").notEmpty().withMessage("Venue is required."),
  body("eventDate").isISO8601().withMessage("Valid event date is required."),
  body("status")
    .optional()
    .isIn(["draft", "active", "completed"])
    .withMessage("Invalid event status."),
];

const eventIdValidation = [
  param("id").isMongoId().withMessage("Valid event id is required."),
];

async function createEvent(req, res, next) {
  try {
    const event = await Event.create({
      ...req.body,
      createdBy: req.user._id,
    });

    return success(res, 201, "Event created.", { event });
  } catch (error) {
    next(error);
  }
}

async function listEvents(_req, res, next) {
  try {
    const events = await Event.find().sort({ eventDate: -1 }).lean();
    return success(res, 200, "Events loaded.", { events });
  } catch (error) {
    next(error);
  }
}

async function getEvent(req, res, next) {
  try {
    const event = await Event.findById(req.params.id).lean();

    if (!event) {
      const error = new Error("Event not found.");
      error.statusCode = 404;
      throw error;
    }

    return success(res, 200, "Event loaded.", { event });
  } catch (error) {
    next(error);
  }
}

async function updateEvent(req, res, next) {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      const error = new Error("Event not found.");
      error.statusCode = 404;
      throw error;
    }

    return success(res, 200, "Event updated.", { event });
  } catch (error) {
    next(error);
  }
}

async function deleteEvent(req, res, next) {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      const error = new Error("Event not found.");
      error.statusCode = 404;
      throw error;
    }

    return success(res, 200, "Event deleted.", { eventId: req.params.id });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  eventValidation,
  eventIdValidation,
  createEvent,
  listEvents,
  getEvent,
  updateEvent,
  deleteEvent,
};
