import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockManga, mockChapters } from "../data/mockData";

const MangaDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const manga = mockManga.find((m) => m.id === id);
  const chapters = mockChapters.filter((ch) => ch.mangaId === id);

  if (!manga) {
    return <div style={styles.notFound}>Manga not found</div>;
  }

  return (
    <div style={styles.container}>
      {/* Header with cover and info */}
      <div style={styles.header}>
        <img src={manga.coverImage} alt={manga.title} style={styles.cover} />
        <div style={styles.info}>
          <h1 style={styles.title}>{manga.title}</h1>
          <p style={styles.author}>By {manga.author}</p>
          <div style={styles.genres}>
            {manga.genres.map((genre) => (
              <span key={genre} style={styles.genre}>
                {genre}
              </span>
            ))}
          </div>
          <p style={styles.description}>{manga.description}</p>
          <div style={styles.metadata}>
            <span style={styles.status(manga.status)}>{manga.status}</span>
            <span style={styles.rating}>⭐ {manga.rating}</span>
            <span style={styles.views}>
              👁️ {manga.views.toLocaleString()} views
            </span>
          </div>
          <button style={styles.startButton}>Start Reading</button>
        </div>
      </div>

      {/* Chapters list */}
      <div style={styles.chaptersSection}>
        <h2 style={styles.chaptersTitle}>Chapters</h2>
        {chapters.length > 0 ? (
          <div style={styles.chapterList}>
            {chapters.map((chapter) => (
              <div key={chapter.id} style={styles.chapterItem}>
                <div>
                  <span style={styles.chapterNumber}>
                    Chapter {chapter.chapterNumber}
                  </span>
                  <span style={styles.chapterTitle}> - {chapter.title}</span>
                </div>
                <div style={styles.chapterMeta}>
                  <span style={styles.chapterViews}>👁️ {chapter.views}</span>
                  <span style={styles.chapterDate}>{chapter.publishedAt}</span>
                  <button
                    style={styles.readButton}
                    onClick={() => navigate(`/reader/${chapter.id}`)}
                  >
                    Read
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={styles.noChapters}>No chapters yet</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
  },
  notFound: {
    textAlign: "center" as const,
    padding: "50px",
    fontSize: "1.2rem",
    color: "#666",
  },
  header: {
    display: "flex",
    gap: "30px",
    marginBottom: "40px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  cover: {
    width: "250px",
    height: "350px",
    objectFit: "cover" as const,
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: "2rem",
    marginBottom: "10px",
    color: "#333",
  },
  author: {
    fontSize: "1.1rem",
    color: "#666",
    marginBottom: "15px",
  },
  genres: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap" as const,
  },
  genre: {
    backgroundColor: "#f0f0f0",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "0.9rem",
    color: "#666",
  },
  description: {
    fontSize: "1rem",
    lineHeight: "1.6",
    color: "#444",
    marginBottom: "20px",
  },
  metadata: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    alignItems: "center",
  },
  status: (status: string) => ({
    padding: "5px 12px",
    borderRadius: "20px",
    backgroundColor:
      status === "Ongoing"
        ? "#27ae60"
        : status === "Completed"
        ? "#3498db"
        : "#e67e22",
    color: "white",
    fontSize: "0.9rem",
  }),
  rating: {
    color: "#f39c12",
    fontSize: "1rem",
  },
  views: {
    color: "#7f8c8d",
    fontSize: "1rem",
  },
  startButton: {
    backgroundColor: "#e9354a",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold" as const,
  },
  chaptersSection: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  chaptersTitle: {
    fontSize: "1.5rem",
    marginBottom: "20px",
    color: "#333",
  },
  chapterList: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },
  chapterItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    border: "1px solid #eee",
  },
  chapterNumber: {
    fontWeight: "bold" as const,
    color: "#333",
  },
  chapterTitle: {
    color: "#666",
  },
  chapterMeta: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  chapterViews: {
    color: "#7f8c8d",
    fontSize: "0.9rem",
  },
  chapterDate: {
    color: "#95a5a6",
    fontSize: "0.9rem",
  },
  readButton: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "5px 15px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  noChapters: {
    textAlign: "center" as const,
    color: "#666",
    padding: "40px",
  },
};

export default MangaDetail;
