import React from "react";
import { useAuth } from "../context/AuthContext";
import { useLibrary } from "../context/LibraryContext";

const MyManga: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { library } = useLibrary();

  if (!isAuthenticated) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>Please login to view your library</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h1>My Manga Library</h1>
      {library.length === 0 ? (
        <p>Your library is empty</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {library.map((manga) => (
            <div key={manga.id}>
              <img
                src={manga.coverImage}
                alt={manga.title}
                style={{ width: "100%", height: "250px", objectFit: "cover" }}
              />
              <h3>{manga.title}</h3>
              <p>{manga.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyManga;
