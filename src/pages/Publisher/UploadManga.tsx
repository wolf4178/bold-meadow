import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const UploadManga: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    genres: "",
    status: "Ongoing",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, save to database
    alert("Manga uploaded successfully! (Demo)");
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
      <div style={styles.header}>
        <h1 style={styles.title}>Upload New Manga</h1>
        <button
          onClick={() => navigate("/publisher")}
          style={styles.backButton}
        >
          ← Back to Dashboard
        </button>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={styles.input}
            placeholder="Enter manga title"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Author *</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
            style={styles.input}
            placeholder="Enter author name"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            style={styles.textarea}
            placeholder="Enter manga description"
            rows={5}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Genres (comma separated) *</label>
          <input
            type="text"
            name="genres"
            value={formData.genres}
            onChange={handleChange}
            required
            style={styles.input}
            placeholder="e.g. Action, Fantasy, Drama"
          />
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

        <div style={styles.formGroup}>
          <label style={styles.label}>Cover Image</label>
          <input type="file" accept="image/*" style={styles.fileInput} />
          <p style={styles.helpText}>Recommended size: 200x300 pixels</p>
        </div>

        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.submitButton}>
            Upload Manga
          </button>
          <button
            type="button"
            onClick={() => navigate("/publisher")}
            style={styles.cancelButton}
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
    maxWidth: "800px",
    margin: "0 auto",
    padding: "30px 20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  title: {
    fontSize: "2rem",
    color: "#333",
  },
  backButton: {
    backgroundColor: "transparent",
    color: "#666",
    border: "1px solid #ddd",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  form: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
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
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
    fontFamily: "inherit",
  },
  select: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
    backgroundColor: "white",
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
    marginTop: "30px",
  },
  submitButton: {
    backgroundColor: "#e9354a",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold" as const,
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

export default UploadManga;
