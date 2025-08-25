import React, { useEffect, useState } from "react";
import axios from "axios";
import "./LiveAuctions.css";

export default function LiveAuctions() {
  const [liveAuctions, setLiveAuctions] = useState([]);

  useEffect(() => {
    fetchLiveAuctions();
  }, []);

  const fetchLiveAuctions = async () => {
    try {
      const res = await axios.get("http://localhost:3000/auction/live");
      setLiveAuctions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 style={{ color: "#FFD700" }}>Live Auctions</h2>
      <div className="auction-grid">
        {liveAuctions.map((auction) => (
          <div key={auction._id} className="auction-card">
            
            {/* ✅ LIVE Badge */}
            <div className="live-badge">
              <span className="dot"></span>
              Live
            </div>

            {auction.image && (
              <img
                src={`http://localhost:3000${auction.image}`}
                alt={auction.title}
                className="auction-image"
              />
            )}
            <h3>{auction.title}</h3>
            <p>{auction.description}</p>
            <p>Current Price: {auction.currentPrice}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
