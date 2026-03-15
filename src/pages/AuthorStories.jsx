import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { stories } from "../data/stories";
import { authors } from "../data/authors";

const AuthorStories = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const author = authors.find((a) => a.id === parseInt(id));
  const authorStories = stories.filter((s) => s.author.id === author.id);

  if (!author) {
    return <div>Author not found</div>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <button onClick={() => navigate("/")}>← Back</button>
      <div style={{ marginTop: "2rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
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
            }}
          />
          <div>
            <h1>Stories {author.name}</h1>
            <p style={{ color: "#666" }}>{author.bio}</p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "2rem",
          }}
        >
          {authorStories.map((story) => (
            <div
              key={story.id}
              onClick={() => navigate(`/story/${story.id}`)}
              style={{
                border: "1px solid #eee",
                borderRadius: "8px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.2s",
                ":hover": {
                  transform: "scale(1.02)",
                },
              }}
            >
              <img
                src={story.image}
                alt={story.title}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />
              <div style={{ padding: "1rem" }}>
                <h3 style={{ margin: "0 0 0.5rem 0" }}>{story.title}</h3>
                <p style={{ color: "#666", marginBottom: "1rem" }}>
                  {story.excerpt}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                </div>
                <p
                  style={{
                    color: "#888",
                    fontSize: "0.9rem",
                    marginTop: "1rem",
                  }}
                >
                  {story.date} • {story.readTime} minutes read
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuthorStories;
