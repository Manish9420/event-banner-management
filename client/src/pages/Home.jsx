
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  uploadEventImage,
  createEvent,
} from "../services/eventService";

function Home() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setError("Please select an event banner!");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Step 1: Upload image to Cloudinary
      const formData = new FormData();
      formData.append("image", image);

      const uploadResponse = await uploadEventImage(formData);

      // Step 2: Save event details in PostgreSQL
      const eventResponse = await createEvent({
        title,
        description,
        imageUrl: uploadResponse.data.imageUrl,
        publicId: uploadResponse.data.publicId,
      });

      // Step 3: Navigate to the created event
      navigate(`/event/${eventResponse.data.id}`);
    } catch (error) {
      setError(
        error.response?.data?.message || "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="home-container">
      <div className="form-card">
        <div className="form-heading">
          <span className="form-tag">EVENT MANAGEMENT</span>
          <h1>Create Your Event</h1>
          <p>Upload your event details and banner.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Event Title</label>
          <input
            type="text"
            placeholder="Enter event title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            placeholder="Describe your event..."
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label>Event Banner</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            required
          />

          {image && (
            <div className="image-preview">
              <img
                src={URL.createObjectURL(image)}
                alt="Event preview"
              />
            </div>
          )}

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Uploading..." : "Create Event"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default Home;
