import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Sidebar.css";

export default function Sidebar() {
  const { logout } = useContext(AuthContext);

  return (
    <aside className="sidebar">
      <ul>
        <li><Link to="/admin">Dashboard</Link></li>
        <li><Link to="/admin/auctions">Auctions</Link></li>
        <li><Link to="/admin/users">User List</Link></li>
        <li><button onClick={logout} className="logout-btn">Logout</button></li>
      </ul>
    </aside>
  );
}
