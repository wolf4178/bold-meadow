import React from "react";
import { useNavigate } from "react-router-dom";
import { Manga } from "../types";

interface MangaCardProps {
  manga: Manga;
}

const MangaCard: React.FC<MangaCardProps> = ({ manga }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/manga/${manga.id}`);
  };

  return (
    <div style={styles.card} onClick={handleClick}>
      <img src={manga.coverImage} alt={manga.title} style={styles.cover} />
      <div style={styles.info}>
        <h3 style={styles.title}>{manga.title}</h3>
        <p style={styles.author}>by {manga.author}</p>
        <div style={styles.genres}>
          {manga.genres.slice(0, 2).map((genre) => (
            <span key={genre} style={styles.genre}>
              {genre}
            </span>
          ))}
        </div>
        <div style={styles.footer}>
          <span style={styles.rating}>⭐ {manga.rating}</span>
          <span style={styles.views}>👁️ {manga.views.toLocaleString()}</span>
          <span style={styles.status(manga.status)}>{manga.status}</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "white",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
    cursor: "pointer",
    width: "200px",
    ":hover": {
      transform: "translateY(-4px)",
    },
  },
  cover: {
    width: "100%",
    height: "250px",
    objectFit: "cover" as const,
  },
  info: {
    padding: "12px",
  },
  title: {
    fontSize: "1rem",
    fontWeight: "bold" as const,
    marginBottom: "4px",
  },
  author: {
    fontSize: "0.85rem",
    color: "#666",
    marginBottom: "8px",
  },
  genres: {
    display: "flex",
    gap: "4px",
    marginBottom: "8px",
    flexWrap: "wrap" as const,
  },
  genre: {
    backgroundColor: "#f0f0f0",
    padding: "2px 8px",
    borderRadius: "12px",
    fontSize: "0.75rem",
    color: "#666",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "0.75rem",
  },
  rating: {
    color: "#f39c12",
  },
  views: {
    color: "#7f8c8d",
  },
  status: (status: string) => ({
    padding: "2px 6px",
    borderRadius: "4px",
    backgroundColor:
      status === "Ongoing"
        ? "#27ae60"
        : status === "Completed"
        ? "#3498db"
        : "#e67e22",
    color: "white",
    fontSize: "0.7rem",
  }),
};

export default MangaCard;
