import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Destinations from "../pages/Destinations";
import DestinationDetail from "../pages/DestinationDetail";
import Story from "../pages/Story";
import AuthorStories from "../pages/AuthorStories";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destinations/:id" element={<DestinationDetail />} />
      <Route path="/story/:id" element={<Story />} />
      <Route path="/author/:id/stories" element={<AuthorStories />} />
    </Routes>
  );
};

export default AppRouter;
