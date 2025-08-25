import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Sidebar.css";

export default function Sidebar() {
  const { logout } = useContext(AuthContext);

  return (
    <aside className="sidebar">
      <ul>
        <li>
          <NavLink 
            to="/user/dashboard" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Live Auctions
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/user/create" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Create Auction
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/user/bids" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Place Bids
          </NavLink>
        </li>
        
        <li>
          <NavLink 
            to="/user/myauctions" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            MyAuctions
          </NavLink>
        </li>
        
        <li>
          <button onClick={logout} className="logout-btn">Logout</button>
        </li>
      </ul>
    </aside>
  );
}
