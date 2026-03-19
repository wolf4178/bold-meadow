import React, { useState } from "react";
import MangaCard from "../components/MangaCard";
import { mockManga } from "../data/mockData";

const Browse: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const genres = [
    "all",
    "Action",
    "Fantasy",
    "Sci-Fi",
    "Historical",
    "Mystery",
    "Drama",
    "School Life",
    "Cyberpunk",
    "Adventure",
  ];

  const filteredManga = mockManga.filter((manga) => {
    // Filter by genre
    const matchesGenre =
      selectedGenre === "all" || manga.genres.includes(selectedGenre);

    // Filter by search query
    const matchesSearch =
      manga.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      manga.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      manga.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesGenre && matchesSearch;
  });

  return (
    <main style={styles.main}>
      <div style={styles.header}>
        <h1 style={styles.title}>Browse Manga</h1>

        {/* Search Bar */}
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="🔍 Search by title, author, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={styles.clearButton}
            >
              ✕
            </button>
          )}
        </div>

        {/* Genre Filter */}
        <div style={styles.filters}>
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              style={{
                ...styles.filterButton,
                ...(selectedGenre === genre ? styles.filterButtonActive : {}),
              }}
            >
              {genre === "all" ? "All" : genre}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p style={styles.resultsCount}>
          Found {filteredManga.length}{" "}
          {filteredManga.length === 1 ? "result" : "results"}
        </p>
      </div>

      {/* Results */}
      {filteredManga.length > 0 ? (
        <div style={styles.grid}>
          {filteredManga.map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      ) : (
        <div style={styles.noResults}>
          <p style={styles.noResultsText}>
            No manga found matching your criteria
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedGenre("all");
            }}
            style={styles.clearFiltersButton}
          >
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
};

const styles = {
  main: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "30px",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "20px",
    color: "#333",
  },
  searchContainer: {
    position: "relative" as const,
    marginBottom: "20px",
  },
  searchInput: {
    width: "100%",
    padding: "15px 45px 15px 20px",
    border: "2px solid #e0e0e0",
    borderRadius: "30px",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s",
    ":focus": {
      borderColor: "#e9354a",
    },
  },
  clearButton: {
    position: "absolute" as const,
    right: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    fontSize: "1.2rem",
    cursor: "pointer",
    color: "#999",
    padding: "5px",
  },
  filters: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
    flexWrap: "wrap" as const,
  },
  filterButton: {
    padding: "8px 16px",
    border: "1px solid #ddd",
    borderRadius: "20px",
    background: "white",
    cursor: "pointer",
    fontSize: "0.9rem",
    transition: "all 0.2s",
  },
  filterButtonActive: {
    background: "#e9354a",
    color: "white",
    border: "1px solid #e9354a",
  },
  resultsCount: {
    color: "#666",
    fontSize: "0.95rem",
    marginTop: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
  },
  noResults: {
    textAlign: "center" as const,
    padding: "60px 20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "12px",
  },
  noResultsText: {
    fontSize: "1.2rem",
    color: "#666",
    marginBottom: "20px",
  },
  clearFiltersButton: {
    backgroundColor: "#e9354a",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
  },
};

export default Browse;
