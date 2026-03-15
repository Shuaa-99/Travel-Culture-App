import React from "react";
import { useNavigate } from "react-router-dom";
import { authors } from "../data/authors";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Authors</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
        {authors.map((author) => (
          <div
            key={author.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "1rem",
              width: "300px",
            }}
          >
            <img
              src={author.avatar}
              alt={author.name}
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "1rem",
              }}
            />
            <h3>{author.name}</h3>
            <p style={{ color: "#666" }}>{author.bio}</p>
            <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
              <div
                onClick={() => navigate(`/author/${author.id}/stories`)}
                style={{
                  flex: 1,
                  backgroundColor: "#f8f9fa",
                  padding: "1rem",
                  borderRadius: "4px",
                  textAlign: "center",
                  cursor: "pointer",
                  ":hover": {
                    backgroundColor: "#e9ecef",
                  },
                }}
              >
                <h4>Stories</h4>
                <p style={{ fontSize: "0.8rem" }}>{author.stories} story</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
