import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockManga, mockChapters } from "../../data/mockData";

const ManageChapters: React.FC = () => {
  const { mangaId } = useParams<{ mangaId: string }>();
  const navigate = useNavigate();

  const manga = mockManga.find((m) => m.id === mangaId);
  const chapters = mockChapters.filter((ch) => ch.mangaId === mangaId);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newChapter, setNewChapter] = useState({
    chapterNumber: "",
    title: "",
    pages: "",
  });

  if (!manga) {
    return <div style={styles.notFound}>Manga not found</div>;
  }

  const handleAddChapter = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, save to database
    alert(`Chapter ${newChapter.chapterNumber} added! (Demo)`);
    setShowAddForm(false);
    setNewChapter({ chapterNumber: "", title: "", pages: "" });
  };

  const handleDeleteChapter = (chapterId: string) => {
    if (window.confirm("Are you sure you want to delete this chapter?")) {
      alert(`Chapter deleted! (Demo)`);
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <button
            onClick={() => navigate("/publisher")}
            style={styles.backButton}
          >
            ← Back to Dashboard
          </button>
          <h1 style={styles.title}>{manga.title}</h1>
          <p style={styles.subtitle}>Manage Chapters</p>
        </div>
        <button
          style={styles.addButton}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "✕ Cancel" : "+ Add New Chapter"}
        </button>
      </div>

      {/* Add Chapter Form */}
      {showAddForm && (
        <div style={styles.formContainer}>
          <h3 style={styles.formTitle}>Add New Chapter</h3>
          <form onSubmit={handleAddChapter} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Chapter Number *</label>
              <input
                type="number"
                value={newChapter.chapterNumber}
                onChange={(e) =>
                  setNewChapter({
                    ...newChapter,
                    chapterNumber: e.target.value,
                  })
                }
                required
                style={styles.input}
                placeholder="e.g. 4"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Chapter Title *</label>
              <input
                type="text"
                value={newChapter.title}
                onChange={(e) =>
                  setNewChapter({ ...newChapter, title: e.target.value })
                }
                required
                style={styles.input}
                placeholder="e.g. The Final Battle"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Pages (image files)</label>
              <input
                type="file"
                multiple
                accept="image/*"
                style={styles.fileInput}
              />
              <p style={styles.helpText}>
                Select multiple images for chapter pages
              </p>
            </div>

            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.submitButton}>
                Upload Chapter
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                style={styles.cancelButton}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Chapters List */}
      <div style={styles.chaptersSection}>
        <h2 style={styles.sectionTitle}>Chapters</h2>

        {chapters.length > 0 ? (
          <div style={styles.chapterList}>
            {chapters.map((chapter) => (
              <div key={chapter.id} style={styles.chapterCard}>
                <div style={styles.chapterInfo}>
                  <span style={styles.chapterNumber}>
                    Chapter {chapter.chapterNumber}
                  </span>
                  <span style={styles.chapterTitle}> - {chapter.title}</span>
                  <div style={styles.chapterMeta}>
                    <span style={styles.pageCount}>
                      📄 {chapter.pages.length} pages
                    </span>
                    <span style={styles.chapterViews}>
                      👁️ {chapter.views} views
                    </span>
                    <span style={styles.chapterDate}>
                      📅 {chapter.publishedAt}
                    </span>
                  </div>
                </div>
                <div style={styles.chapterActions}>
                  <button
                    style={styles.editChapterButton}
                    onClick={() => alert("Edit chapter (Demo)")}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.deleteChapterButton}
                    onClick={() => handleDeleteChapter(chapter.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.noChapters}>
            <p>No chapters yet</p>
            <button
              style={styles.addFirstButton}
              onClick={() => setShowAddForm(true)}
            >
              + Add Your First Chapter
            </button>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div style={styles.statsSection}>
        <div style={styles.statBox}>
          <span style={styles.statNumber}>{chapters.length}</span>
          <span style={styles.statLabel}>Total Chapters</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statNumber}>
            {chapters.reduce((sum, ch) => sum + ch.views, 0)}
          </span>
          <span style={styles.statLabel}>Total Views</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statNumber}>
            {chapters.reduce((sum, ch) => sum + ch.pages.length, 0)}
          </span>
          <span style={styles.statLabel}>Total Pages</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "30px 20px",
  },
  notFound: {
    textAlign: "center" as const,
    padding: "50px",
    fontSize: "1.2rem",
    color: "#666",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "30px",
  },
  backButton: {
    backgroundColor: "transparent",
    color: "#666",
    border: "1px solid #ddd",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
    marginBottom: "10px",
  },
  title: {
    fontSize: "2rem",
    color: "#333",
    marginBottom: "5px",
  },
  subtitle: {
    fontSize: "1rem",
    color: "#666",
  },
  addButton: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold" as const,
  },
  formContainer: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "30px",
  },
  formTitle: {
    fontSize: "1.2rem",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "15px",
  },
  formGroup: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold" as const,
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  fileInput: {
    width: "100%",
    padding: "10px",
    border: "1px dashed #ddd",
    borderRadius: "4px",
    backgroundColor: "#f8f9fa",
  },
  helpText: {
    fontSize: "0.85rem",
    color: "#666",
    marginTop: "5px",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  submitButton: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  cancelButton: {
    backgroundColor: "#95a5a6",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  chaptersSection: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "30px",
  },
  sectionTitle: {
    fontSize: "1.3rem",
    marginBottom: "20px",
    color: "#333",
  },
  chapterList: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },
  chapterCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    border: "1px solid #eee",
  },
  chapterInfo: {
    flex: 1,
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
    marginTop: "5px",
    fontSize: "0.85rem",
  },
  pageCount: {
    color: "#3498db",
  },
  chapterViews: {
    color: "#7f8c8d",
  },
  chapterDate: {
    color: "#95a5a6",
  },
  chapterActions: {
    display: "flex",
    gap: "8px",
  },
  editChapterButton: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "5px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  deleteChapterButton: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "5px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  noChapters: {
    textAlign: "center" as const,
    padding: "40px",
    color: "#666",
  },
  addFirstButton: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "15px",
  },
  statsSection: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginTop: "20px",
  },
  statBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center" as const,
  },
  statNumber: {
    display: "block",
    fontSize: "1.8rem",
    fontWeight: "bold" as const,
    color: "#e9354a",
    marginBottom: "5px",
  },
  statLabel: {
    fontSize: "0.9rem",
    color: "#666",
  },
};

export default ManageChapters;
