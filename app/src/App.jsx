import { useState } from "react";
import events from "./events.json";

const card = {
  border: "1px solid #ccc",
  borderRadius: 8,
  padding: 16,
  marginBottom: 12,
};

const input = { padding: 8, margin: 4, fontSize: 16 };

// Each city once, in alphabetical order
const cities = [...new Set(events.map((event) => event.city))].sort();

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
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");

  const shown = events.filter(
    (event) =>
      event.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (city === "All" || event.city === city)
  );

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 16 }}>
      <h1>Local Fest Finder</h1>

      <div style={{ marginBottom: 16 }}>
        <input
          style={input}
          placeholder="Search events"
          aria-label="Search events"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          style={input}
          aria-label="Filter by city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="All">All cities</option>
          {cities.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {shown.length === 0 && <p>No events found.</p>}

      {shown.map((event) => (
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
