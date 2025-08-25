import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import "./MyAuctions.css";

export default function MyAuctions() {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3000/auction/my/auctions",
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        setAuctions(data);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to fetch auctions");
      } finally {
        setLoading(false);
      }
    };
    fetchAuctions();
  }, []);

  if (loading) return <p className="loading-text">Loading auctions...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="my-auctions-container">
      <h2 className="page-title">My Auctions</h2>
      {auctions.length === 0 ? (
        <p className="no-auctions">No auctions created yet.</p>
      ) : (
        <div className="auctions-grid">
          {auctions.map((auction) => (
            <div key={auction._id} className="auction-card">
              {auction.image && (
                <img
                  src={`http://localhost:3000${auction.image}`}
                  alt={auction.title}
                  className="auction-image"
                />
              )}
              <div className="auction-details">
                <h3 className="auction-title">{auction.title}</h3>
                <p className="auction-description">{auction.description}</p>
                <p className="auction-price">
                  Current Price: <span>${auction.currentPrice}</span>
                </p>
                <p className="auction-endtime">
                  Ends At: {new Date(auction.endTime).toLocaleString()}
                </p>
                <p className={`auction-status ${auction.status}`}>
                  Status: {auction.status.toUpperCase()}
                </p>
                <div className="auction-actions">
                  <NavLink
                    to={`/user/mybids/${auction._id}`}
                    className="action-link"
                  >
                    View Bids
                  </NavLink>
                  <NavLink
                    to={`/user/winner/${auction._id}`}
                    className="action-link"
                  >
                    View Winner
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
