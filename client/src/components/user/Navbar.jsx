import React from "react";
import "./Navbar.css";
import logo from "../../assets/BidSphere.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="BidSphere Logo" width={50} height={50} />
        <h1>BidSphere</h1>
      </div>
    </nav>
  );
}
