import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { destinations } from "../data/destinations";

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find((d) => d.id === parseInt(id));

  return (
    <div style={{ padding: "2rem" }}>
      <button onClick={() => navigate("/destinations")}>← Back</button>
      <h2>{destination.name}</h2>
      <p>
        {destination.country} - {destination.continent}
      </p>

      <div style={{ marginTop: "1.5rem" }}>
        <img
          src={destination.heroImage}
          alt={destination.name}
          style={{
            width: "100%",
            maxHeight: "400px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h3>Description</h3>
        <div dangerouslySetInnerHTML={{ __html: destination.description }} />
      </div>
    </div>
  );
};

export default DestinationDetail;
