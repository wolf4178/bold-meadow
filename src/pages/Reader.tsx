import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockChapters } from "../data/mockData";

const Reader: React.FC = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();

  const chapter = mockChapters.find((ch) => ch.id === chapterId);
  const [currentPage, setCurrentPage] = useState(0);

  if (!chapter) {
    return <div style={styles.notFound}>Chapter not found</div>;
  }

  const handleNextPage = () => {
    if (currentPage < chapter.pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div style={styles.container}>
      {/* Reader Header */}
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backButton}>
          ← Back
        </button>
        <div style={styles.chapterInfo}>
          <span>
            Chapter {chapter.chapterNumber}: {chapter.title}
          </span>
        </div>
        <div style={styles.pageInfo}>
          Page {currentPage + 1} of {chapter.pages.length}
        </div>
      </div>

      {/* Manga Page */}
      <div style={styles.readerArea}>
        <div style={styles.pageContainer}>
          <img
            src={`https://via.placeholder.com/800x1200?text=Manga+Page+${
              currentPage + 1
            }`}
            alt={`Page ${currentPage + 1}`}
            style={styles.mangaPage}
          />

          {/* Navigation Overlays */}
          <div style={styles.navOverlay}>
            <div style={styles.leftZone} onClick={handlePrevPage} />
            <div style={styles.rightZone} onClick={handleNextPage} />
          </div>
        </div>
      </div>

      {/* Reader Footer */}
      <div style={styles.footer}>
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 0}
          style={{
            ...styles.navButton,
            ...(currentPage === 0 ? styles.disabledButton : {}),
          }}
        >
          ← Previous
        </button>

        <div style={styles.pageSelector}>
          {chapter.pages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              style={{
                ...styles.pageDot,
                ...(currentPage === index ? styles.activeDot : {}),
              }}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          onClick={handleNextPage}
          disabled={currentPage === chapter.pages.length - 1}
          style={{
            ...styles.navButton,
            ...(currentPage === chapter.pages.length - 1
              ? styles.disabledButton
              : {}),
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#1a1a1a",
    display: "flex",
    flexDirection: "column" as const,
  },
  notFound: {
    textAlign: "center" as const,
    padding: "50px",
    fontSize: "1.2rem",
    color: "#fff",
    backgroundColor: "#1a1a1a",
    minHeight: "100vh",
  },
  header: {
    backgroundColor: "#2d2d2d",
    color: "white",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #404040",
  },
  backButton: {
    backgroundColor: "transparent",
    color: "white",
    border: "1px solid #404040",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
  chapterInfo: {
    fontSize: "1rem",
    fontWeight: "bold" as const,
  },
  pageInfo: {
    color: "#b0b0b0",
    fontSize: "0.9rem",
  },
  readerArea: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    position: "relative" as const,
  },
  pageContainer: {
    position: "relative" as const,
    maxWidth: "800px",
    width: "100%",
  },
  mangaPage: {
    width: "100%",
    height: "auto",
    maxHeight: "calc(100vh - 200px)",
    objectFit: "contain" as const,
    borderRadius: "4px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
  },
  navOverlay: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
  },
  leftZone: {
    flex: 1,
    cursor: "w-resize",
    height: "100%",
  },
  rightZone: {
    flex: 1,
    cursor: "e-resize",
    height: "100%",
  },
  footer: {
    backgroundColor: "#2d2d2d",
    padding: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #404040",
  },
  navButton: {
    backgroundColor: "#404040",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
    minWidth: "100px",
  },
  disabledButton: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  pageSelector: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap" as const,
    justifyContent: "center",
  },
  pageDot: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#404040",
    color: "white",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.8rem",
  },
  activeDot: {
    backgroundColor: "#e9354a",
    color: "white",
  },
};

export default Reader;
