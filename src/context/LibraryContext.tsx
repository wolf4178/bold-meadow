import React, { createContext, useState, useContext, ReactNode } from "react";
import { useAuth } from "./AuthContext";

interface Manga {
  id: string;
  title: string;
  author: string;
  coverImage: string;
}

interface LibraryContextType {
  library: Manga[];
  addToLibrary: (manga: Manga) => void;
  removeFromLibrary: (mangaId: string) => void;
  isInLibrary: (mangaId: string) => boolean;
  readingHistory: { mangaId: string; chapterId: string; timestamp: number }[];
  addToHistory: (mangaId: string, chapterId: string) => void;
  clearHistory: () => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated } = useAuth();
  const [library, setLibrary] = useState<Manga[]>([]);
  const [readingHistory, setReadingHistory] = useState<any[]>([]);

  const addToLibrary = (manga: Manga) => {
    if (!isAuthenticated) {
      alert("Please login first");
      return;
    }
    setLibrary((prev) => [...prev, manga]);
  };

  const removeFromLibrary = (mangaId: string) => {
    setLibrary((prev) => prev.filter((m) => m.id !== mangaId));
  };

  const isInLibrary = (mangaId: string) => {
    return library.some((m) => m.id === mangaId);
  };

  const addToHistory = (mangaId: string, chapterId: string) => {
    setReadingHistory((prev) =>
      [{ mangaId, chapterId, timestamp: Date.now() }, ...prev].slice(0, 10)
    );
  };

  const clearHistory = () => {
    setReadingHistory([]);
  };

  return (
    <LibraryContext.Provider
      value={{
        library,
        addToLibrary,
        removeFromLibrary,
        isInLibrary,
        readingHistory,
        addToHistory,
        clearHistory,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (context === undefined) {
    throw new Error("useLibrary must be used within a LibraryProvider");
  }
  return context;
};
