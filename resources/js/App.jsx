import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "../css/app.css";

import Landing from "./pages/landing";
import Login from "./pages/Login";
import Register from "./pages/register";

import DashboardLayout from "./pages/dashboard/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import DashboardPosts from "./pages/dashboard/DashboardPosts";
import CreatePost from "./pages/dashboard/CreatePost";
import EditPost from "./pages/dashboard/EditPost";
import Profile from "./pages/dashboard/profile";
import Feed from "./pages/dashboard/Feed";

import PrivateRoute from "./PrivateRoute";

function App() {
  // Sync logout across tabs
  useEffect(() => {
    const syncLogout = (e) => {
      if (e.key === "token" && !e.newValue) {
        window.location.href = "/login"; // redirect semua tab
      }
    };
    window.addEventListener("storage", syncLogout);
    return () => window.removeEventListener("storage", syncLogout);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PUBLIC FEED */}
        <Route path="/feed" element={<Feed />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }>
          <Route index element={<DashboardHome />} />
          <Route path="posts" element={<DashboardPosts />} />
          <Route path="posts/:id/edit" element={<EditPost />} />
          <Route path="create" element={<CreatePost />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("app")).render(<App />);
