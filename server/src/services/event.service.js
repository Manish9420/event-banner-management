import { prisma } from "../config/database.js";

// Create Event
export const createEvent = async (eventData) => {
  const event = await prisma.event.create({
    data: {
      title: eventData.title,
      description: eventData.description,
      imageUrl: eventData.imageUrl,
      publicId: eventData.publicId,
    },
  });

  return event;
};

// Get All Events
export const getAllEvents = async () => {
  const events = await prisma.event.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return events;
};

// Get Event By ID
export const getEventById = async (id) => {
  const event = await prisma.event.findUnique({
    where: {
      id,
    },
  });

  return event;
};

// Update Event
export const updateEvent = async (id, eventData) => {
  const event = await prisma.event.update({
    where: {
      id,
    },
    data: {
      title: eventData.title,
      description: eventData.description,
    },
  });

  return event;
};

// Delete Event
export const deleteEvent = async (id) => {
  const event = await prisma.event.delete({
    where: {
      id,
    },
  });

  return event;
};