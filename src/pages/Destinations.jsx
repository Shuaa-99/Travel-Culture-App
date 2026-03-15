import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { destinations } from "../data/destinations";

const Destinations = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const filteredDestinations = destinations.filter((dest) =>
    dest.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Destinations</h1>

   
      <input
        type="text"
        placeholder="Search destinations..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "0.5rem 1rem",
          marginBottom: "1.5rem",
          width: "100%",
          maxWidth: "400px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontSize: "1rem",
        }}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
        {filteredDestinations.map((dest) => (
          <div
            key={dest.id}
            onClick={() => navigate(`/destinations/${dest.id}`)}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "1rem",
              width: "300px",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
          >
            <img
              src={dest.heroImage}
              alt={dest.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "4px",
                marginBottom: "1rem",
              }}
            />
            <h3>{dest.name}</h3>
            <p>
              {dest.country} - {dest.continent}
            </p>
            <p style={{ color: "#666" }}>{dest.shortDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
