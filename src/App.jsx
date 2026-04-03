import React from "react";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import BlogDetailsPage from "./pages/BlogDetailsPage";
import ContactPage from "./pages/ContactPage";
import TourPage from "./pages/TourPage";
import TourDetailsPage from "./pages/TourDetailsPage";
import GalleryPage from "./pages/GalleryPage";
import MainLayout from "./layouts/MainLayout";

const App = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/tour" element={<TourPage />} />
        <Route path="/tours" element={<TourPage />} />
        <Route path="/tour/:id" element={<TourDetailsPage />} />
        <Route path="/tours/:id" element={<TourDetailsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Routes>
    </MainLayout>
  );
};

export default App;
