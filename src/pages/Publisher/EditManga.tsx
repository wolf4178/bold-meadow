import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockManga } from "../../data/mockData";

const EditManga: React.FC = () => {
  const { mangaId } = useParams<{ mangaId: string }>();
  const navigate = useNavigate();

  const manga = mockManga.find((m) => m.id === mangaId);

  const [formData, setFormData] = useState({
    title: manga?.title || "",
    author: manga?.author || "",
    artist: manga?.artist || "",
    description: manga?.description || "",
    genres: manga?.genres.join(", ") || "",
    status: manga?.status || "Ongoing",
  });

  if (!manga) {
    return <div style={styles.notFound}>Manga not found</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, save to database
    alert("Manga updated successfully! (Demo)");
    navigate("/publisher");
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
          <h1 style={styles.title}>Edit Manga</h1>
          <p style={styles.subtitle}>{manga.title}</p>
        </div>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Cover Image Preview */}
        <div style={styles.coverSection}>
          <img
            src={manga.coverImage}
            alt={manga.title}
            style={styles.coverPreview}
          />
          <div style={styles.coverInfo}>
            <h3 style={styles.coverTitle}>Current Cover Image</h3>
            <p style={styles.coverHint}>Click below to change cover</p>
            <input type="file" accept="image/*" style={styles.fileInput} />
          </div>
        </div>

        {/* Basic Info */}
        <div style={styles.formSection}>
          <h3 style={styles.sectionTitle}>Basic Information</h3>

          <div style={styles.formGroup}>
            <label style={styles.label}>Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Author *</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Artist</label>
              <input
                type="text"
                name="artist"
                value={formData.artist}
                onChange={handleChange}
                style={styles.input}
                placeholder="Same as author if blank"
              />
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              style={styles.textarea}
              rows={6}
            />
          </div>

          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Genres *</label>
              <input
                type="text"
                name="genres"
                value={formData.genres}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Action, Fantasy, Drama"
              />
              <p style={styles.hint}>Separate with commas</p>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Hiatus">Hiatus</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Preview */}
        <div style={styles.statsSection}>
          <h3 style={styles.sectionTitle}>Statistics</h3>
          <div style={styles.statsGrid}>
            <div style={styles.statItem}>
              <span style={styles.statLabel}>Total Views</span>
              <span style={styles.statValue}>
                {manga.views.toLocaleString()}
              </span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statLabel}>Rating</span>
              <span style={styles.statValue}>⭐ {manga.rating}</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statLabel}>Created</span>
              <span style={styles.statValue}>{manga.createdAt}</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statLabel}>Last Updated</span>
              <span style={styles.statValue}>{manga.updatedAt}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.actionButtons}>
          <button type="submit" style={styles.saveButton}>
            💾 Save Changes
          </button>
          <button
            type="button"
            style={styles.deleteButton}
            onClick={() => {
              if (
                window.confirm(
                  "Are you sure you want to delete this manga? This cannot be undone."
                )
              ) {
                alert("Manga deleted! (Demo)");
                navigate("/publisher");
              }
            }}
          >
            🗑️ Delete Manga
          </button>
          <button
            type="button"
            style={styles.cancelButton}
            onClick={() => navigate("/publisher")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "900px",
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
    marginBottom: "30px",
  },
  backButton: {
    backgroundColor: "transparent",
    color: "#666",
    border: "1px solid #ddd",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
    marginBottom: "15px",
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
  form: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  coverSection: {
    display: "flex",
    gap: "30px",
    padding: "20px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    marginBottom: "30px",
  },
  coverPreview: {
    width: "150px",
    height: "225px",
    objectFit: "cover" as const,
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  coverInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
  },
  coverTitle: {
    fontSize: "1.1rem",
    marginBottom: "5px",
    color: "#333",
  },
  coverHint: {
    fontSize: "0.9rem",
    color: "#666",
    marginBottom: "15px",
  },
  fileInput: {
    padding: "10px",
    border: "1px dashed #ddd",
    borderRadius: "4px",
    backgroundColor: "white",
  },
  formSection: {
    marginBottom: "30px",
  },
  sectionTitle: {
    fontSize: "1.2rem",
    marginBottom: "20px",
    color: "#333",
    borderBottom: "2px solid #e9354a",
    paddingBottom: "10px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
  },
  formGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "bold" as const,
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "1rem",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "1rem",
    fontFamily: "inherit",
  },
  select: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "1rem",
    backgroundColor: "white",
  },
  hint: {
    fontSize: "0.85rem",
    color: "#666",
    marginTop: "5px",
  },
  statsSection: {
    backgroundColor: "#f8f9fa",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "30px",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
  },
  statItem: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "5px",
  },
  statLabel: {
    fontSize: "0.9rem",
    color: "#666",
  },
  statValue: {
    fontSize: "1.2rem",
    fontWeight: "bold" as const,
    color: "#333",
  },
  actionButtons: {
    display: "flex",
    gap: "15px",
    justifyContent: "flex-end",
  },
  saveButton: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold" as const,
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
  },
  cancelButton: {
    backgroundColor: "#95a5a6",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
  },
};

export default EditManga;
