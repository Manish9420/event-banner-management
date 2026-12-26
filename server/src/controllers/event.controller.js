import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../services/event.service.js";
import cloudinary from "../config/cloudinary.js";



import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";

// Create Event
export const createEventController = asyncHandler(async (req, res) => {
  const event = await createEvent(req.body);

  res.status(201).json({
    success: true,
    message: "Event created successfully!",
    data: event,
  });
});

// Get All Events
export const getAllEventsController = asyncHandler(async (req, res) => {
  const events = await getAllEvents();

  res.status(200).json({
    success: true,
    message: "Events fetched successfully!",
    data: events,
  });
});

// Get Event By ID
export const getEventByIdController = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
    console.log("Requested ID:", req.params.id);
console.log("Converted ID:", id);


  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid event ID!",
    });
  }

  const event = await getEventById(id);

  if (!event) {
    return res.status(404).json({
      success: false,
      message: "Event not found!",
    });
  }

  res.status(200).json({
    success: true,
    message: "Event fetched successfully!",
    data: event,
  });
});

// Update Event
export const updateEventController = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid event ID!",
    });
  }

  const existingEvent = await getEventById(id);

  if (!existingEvent) {
    return res.status(404).json({
      success: false,
      message: "Event not found!",
    });
  }

  const event = await updateEvent(id, req.body);

  res.status(200).json({
    success: true,
    message: "Event updated successfully!",
    data: event,
  });
});

// Delete Event
export const deleteEventController = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid event ID!",
    });
  }

  const existingEvent = await getEventById(id);

  if (!existingEvent) {
    return res.status(404).json({
      success: false,
      message: "Event not found!",
    });
  }

  const event = await deleteEvent(id);

  res.status(200).json({
    success: true,
    message: "Event deleted successfully!",
    data: event,
  });
});


import multer from "multer";
import path from "path";

// Where uploaded files will be stored
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  // What name should the uploaded file have?
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

// Accept only image files
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
});


export const uploadEventImageController = asyncHandler(
  async (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image!",
      });
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "event-banners",
    });

    res.status(200).json({
      success: true,
      message: "Image uploaded to Cloudinary!",
      data: {
        imageUrl: result.secure_url,
        publicId: result.public_id,
      },
    });
  }
);
