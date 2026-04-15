import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../home/index";
import ServicesPage from "../services/index";
import GalleryPage from "../gallery/index";
import MeetTheTeamPage from "../meet-the-team/index";
import BookContactPage from "../book/contact/index";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/meet-the-team" element={<MeetTheTeamPage />} />
      <Route path="/book" element={<BookContactPage />} />
    </Routes>
  );
}
