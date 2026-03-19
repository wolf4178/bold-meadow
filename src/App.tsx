import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { LibraryProvider } from "./context/LibraryContext";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import MangaDetail from "./pages/MangaDetail";
import Reader from "./pages/Reader";
import Login from "./pages/Login";
import MyManga from "./pages/MyManga";
import Dashboard from "./pages/Publisher/Dashboard";
import UploadManga from "./pages/Publisher/UploadManga";
import ManageChapters from "./pages/Publisher/ManageChapters";
import EditManga from "./pages/Publisher/EditManga";
import "./styles.css";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LibraryProvider>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/manga/:id" element={<MangaDetail />} />
            <Route path="/reader/:chapterId" element={<Reader />} />
            <Route path="/login" element={<Login />} />
            <Route path="/my-manga" element={<MyManga />} />
            <Route path="/publisher" element={<Dashboard />} />
            <Route path="/publisher/upload" element={<UploadManga />} />
            <Route
              path="/publisher/chapters/:mangaId"
              element={<ManageChapters />}
            />
            <Route path="/publisher/edit/:mangaId" element={<EditManga />} />
          </Routes>
        </LibraryProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
