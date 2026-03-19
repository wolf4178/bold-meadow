import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { mockManga, mockPublishers } from "../../data/mockData";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  // For demo, using first publisher
  const currentPublisher = mockPublishers[0];
  const myManga = mockManga.filter(
    (m) => m.publisherId === currentPublisher.id
  );

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Publisher Dashboard</h1>
          <p style={styles.welcome}>Welcome back, {currentPublisher.name}!</p>
        </div>
        <button
          style={styles.uploadButton}
          onClick={() => navigate("/publisher/upload")}
        >
          + Upload New Manga
        </button>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>{myManga.length}</h3>
          <p style={styles.statLabel}>Total Manga</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>
            {myManga.reduce((sum, m) => sum + m.views, 0).toLocaleString()}
          </h3>
          <p style={styles.statLabel}>Total Views</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>
            {myManga.filter((m) => m.status === "Ongoing").length}
          </h3>
          <p style={styles.statLabel}>Ongoing Series</p>
        </div>
      </div>

      {/* My Manga List */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Your Manga</h2>
        <div style={styles.mangaList}>
          {myManga.map((manga) => (
            <div key={manga.id} style={styles.mangaCard}>
              <img
                src={manga.coverImage}
                alt={manga.title}
                style={styles.mangaCover}
              />
              <div style={styles.mangaInfo}>
                <h3 style={styles.mangaTitle}>{manga.title}</h3>
                <p style={styles.mangaMeta}>Status: {manga.status}</p>
                <p style={styles.mangaMeta}>
                  Views: {manga.views.toLocaleString()}
                </p>
                <div style={styles.mangaActions}>
                  <button
                    style={styles.editButton}
                    onClick={() => navigate(`/publisher/edit/${manga.id}`)}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.chaptersButton}
                    onClick={() => navigate(`/publisher/chapters/${manga.id}`)}
                  >
                    Manage Chapters
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1200px",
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
    marginBottom: "5px",
  },
  welcome: {
    fontSize: "1rem",
    color: "#666",
  },
  uploadButton: {
    backgroundColor: "#e9354a",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold" as const,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  statCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center" as const,
  },
  statNumber: {
    fontSize: "2rem",
    color: "#e9354a",
    marginBottom: "5px",
  },
  statLabel: {
    color: "#666",
    fontSize: "0.9rem",
  },
  section: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  sectionTitle: {
    fontSize: "1.3rem",
    marginBottom: "20px",
    color: "#333",
  },
  mangaList: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "15px",
  },
  mangaCard: {
    display: "flex",
    gap: "20px",
    padding: "15px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    border: "1px solid #eee",
  },
  mangaCover: {
    width: "60px",
    height: "90px",
    objectFit: "cover" as const,
    borderRadius: "4px",
  },
  mangaInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column" as const,
    gap: "5px",
  },
  mangaTitle: {
    fontSize: "1.1rem",
    color: "#333",
  },
  mangaMeta: {
    fontSize: "0.9rem",
    color: "#666",
  },
  mangaActions: {
    display: "flex",
    gap: "10px",
    marginTop: "5px",
  },
  editButton: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "5px 15px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  chaptersButton: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "5px 15px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default Dashboard;
