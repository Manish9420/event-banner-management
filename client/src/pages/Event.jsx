
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllEvents } from "../services/eventService";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await getAllEvents();
        setEvents(response.data);
      } catch (error) {
        console.error("Failed to fetch events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <p>Loading events...</p>;

  return (
    <main className="events-container">
      <h1>All Events</h1>
      <p>Explore our latest events.</p>

      <div className="events-grid">
        {events.map((event) => (
          <Link
            to={`/event/${event.id}`}
            className="event-list-card"
            key={event.id}
          >
            <img src={event.imageUrl} alt={event.title} />

            <div>
              <h2>{event.title}</h2>
              <p>{event.description}</p>
            </div>
          </Link>
        ))}
      </div>

      {events.length === 0 && <p>No events found.</p>}
    </main>
  );
}

export default Events;
