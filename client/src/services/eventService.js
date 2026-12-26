
import axios from "axios";

const API_URL = "http://localhost:5000/api/events";

// Upload image to Cloudinary through our backend
export const uploadEventImage = async (formData) => {
  const response = await axios.post(
    `${API_URL}/upload`,
    formData
  );

  return response.data;
};

// Save event details in PostgreSQL
export const createEvent = async (eventData) => {
  const response = await axios.post(
    API_URL,
    eventData
  );

  return response.data;
};

// Fetch all events
export const getAllEvents = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};

// Fetch single event
export const getEventById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);

  return response.data;
};
