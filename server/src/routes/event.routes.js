import express from "express";

import {
  createEventController,
  getAllEventsController,
  getEventByIdController,
  updateEventController,
  deleteEventController,
  uploadEventImageController,
} from "../controllers/event.controller.js";
import { upload } from "../config/multer.js";

import { validate } from "../middlewares/validate.middleware.js";

import {
  createEventSchema,
  updateEventSchema,
} from "../validations/event.validation.js";

const router = express.Router();

router.post("/", validate(createEventSchema), createEventController);

router.get("/", getAllEventsController);

router.get("/:id", getEventByIdController);

router.put("/:id", validate(updateEventSchema), updateEventController);

router.delete("/:id", deleteEventController);

router.post(
  "/upload",
  upload.single("image"),
  uploadEventImageController
);

export default router;