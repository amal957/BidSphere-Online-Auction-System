import React from "react";
import { Routes, Route } from "react-router-dom";

import "./AdminDashboard.css";
import Navbar from "../../components/admin/Navbar";
import Sidebar from "../../components/admin/Sidebar";
import LiveAuctions from "./LiveAuctions";
import Auctions from "./Auctions";
import UserList from "./UserList";

export default function AdminDashboard() {
  return (
    <div className="admin-layout">
      {/* Top Navbar */}
      <Navbar />

      <div className="content">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content (routes switch here) */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LiveAuctions />} />     {/* /admin */}
            <Route path="auctions" element={<Auctions />} /> {/* /admin/auctions */}
            <Route path="users" element={<UserList />} />    {/* /admin/users */}
          </Routes>
        </main>
      </div>
    </div>
  );
}
