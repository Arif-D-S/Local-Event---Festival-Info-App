import { useState } from "react";
import events from "./events.json";

const card = {
  border: "1px solid #ccc",
  borderRadius: 8,
  padding: 16,
  marginBottom: 12,
};

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function App() {
  // The id of the event whose details are open (null means none)
  const [openId, setOpenId] = useState(null);

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 16 }}>
      <h1>Local Fest Finder</h1>

      {events.map((event) => (
        <div key={event.id} style={card}>
          <h2>{event.name}</h2>
          <p>
            {event.city} · {formatDate(event.date)}
          </p>

          <button onClick={() => setOpenId(openId === event.id ? null : event.id)}>
            {openId === event.id ? "Hide details" : "View details"}
          </button>

          {openId === event.id && (
            <div>
              <p>Venue: {event.venue}</p>
              <p>{event.description}</p>
            </div>
          )}
        </div>
      ))}
    </main>
  );
}
