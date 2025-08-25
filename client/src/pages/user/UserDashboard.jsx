import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import "./UserDashboard.css";
import Navbar from "../../components/user/Navbar";
import Sidebar from "../../components/user/Sidebar";
import LiveAuctions from "./LiveAuctions";
import CreateAuction from "./CreateAuction";
import PlaceBids from "./PlaceBids";
import AuctionBids from "./AuctionBids";
import AuctionWinner from "./AuctionWinner";
import MyAuctions from "./MyAuctions";

export default function UserDashboard() {
  return (
    <div className="user-layout">
      {/* Top Navbar */}
      <Navbar />

      <div className="content">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<LiveAuctions/>} />
            <Route path="create" element={<CreateAuction />} />
            <Route path="bids"  element={<PlaceBids/>}/>
            <Route path="myauctions" element={<MyAuctions />} />
            <Route path="mybids/:id" element={<AuctionBids />} />
            <Route path="winner/:id" element={<AuctionWinner />} />
          </Routes>

        </main>
      </div>
    </div>
  );
}
