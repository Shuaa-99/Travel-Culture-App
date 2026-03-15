import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { stories } from "../data/stories";

const Story = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const story = stories.find((s) => s.id === parseInt(id));

  if (!story) {
    return <div>Story not found</div>;
  }
  return (
    <div style={{ padding: "2rem" }}>
      <button onClick={() => navigate("/")}>← Back</button>
      <div style={{ marginTop: "2rem" }}>
        <img
          src={story.heroImage}
          alt={story.title}
          style={{
            width: "100%",
            height: "400px",
            objectFit: "cover",
            borderRadius: "8px",
            marginBottom: "2rem",
          }}
        />
        <h1>{story.title}</h1>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            margin: "1rem 0",
          }}
        >
          <img
            src={story.author.avatar}
            alt={story.author.name}
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <div>
            <p style={{ margin: 0 }}>
              <strong>{story.author.name}</strong>
            </p>
          </div>
        </div>
        <div
          style={{
            maxWidth: "800px",
            margin: "2rem auto",
            lineHeight: "1.8",
          }}
        >
          <div dangerouslySetInnerHTML={{ __html: story.content }} />
        </div>
      </div>
    </div>
  );
};

export default Story;
