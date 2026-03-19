import React from "react";
import MangaCard from "../components/MangaCard";
import { mockManga } from "../data/mockData";

const Home: React.FC = () => {
  return (
    <main style={styles.main}>
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Discover Amazing Manga</h1>
        <p style={styles.heroSubtitle}>
          Read the latest chapters from talented publishers
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>🔥 Popular Now</h2>
        <div style={styles.grid}>
          {mockManga.map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>🆕 Latest Updates</h2>
        <div style={styles.grid}>
          {mockManga.slice(0, 3).map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      </section>
    </main>
  );
};

const styles = {
  main: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  hero: {
    textAlign: "center" as const,
    padding: "60px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "12px",
    marginBottom: "40px",
    color: "white",
  },
  heroTitle: {
    fontSize: "2.5rem",
    marginBottom: "10px",
  },
  heroSubtitle: {
    fontSize: "1.2rem",
    opacity: 0.9,
  },
  section: {
    marginBottom: "40px",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    marginBottom: "20px",
    color: "#333",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
    justifyContent: "center",
  },
};

export default Home;
