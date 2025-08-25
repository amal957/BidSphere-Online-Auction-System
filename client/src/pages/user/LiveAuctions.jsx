import React, { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import "./LiveAuctions.css";

const socket = io("http://localhost:3000");

export default function LiveAuctions({ allowBidding = false }) {   // default false
  const [liveAuctions, setLiveAuctions] = useState([]);
  const [bidModal, setBidModal] = useState({ open: false, auctionId: null });
  const [bidAmount, setBidAmount] = useState("");

  useEffect(() => {
    fetchLiveAuctions();

    socket.on("bidUpdate", (data) => {
      setLiveAuctions((prev) =>
        prev.map((a) =>
          a._id === data.auctionId ? { ...a, currentPrice: data.newPrice } : a
        )
      );
    });

    socket.on("auctionEnded", (data) => {
      alert(
        `Auction "${data.title}" ended! ${
          data.winner ? "Winner: " + data.winner.name : "No bids placed."
        }`
      );
      fetchLiveAuctions();
    });

    return () => {
      socket.off("bidUpdate");
      socket.off("auctionEnded");
    };
  }, []);

  const fetchLiveAuctions = async () => {
    try {
      const res = await axios.get("http://localhost:3000/auction/live");
      setLiveAuctions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const openBidModal = (id) => {
    setBidModal({ open: true, auctionId: id });
    setBidAmount("");
  };

  const closeBidModal = () => setBidModal({ open: false, auctionId: null });

  const submitBid = async () => {
    if (!bidAmount || isNaN(bidAmount)) return alert("Enter a valid bid.");
    try {
      await axios.post(
        `http://localhost:3000/auction/bid/${bidModal.auctionId}`,
        { bidAmount: parseFloat(bidAmount) },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      closeBidModal();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to place bid");
      console.error(err.response || err.message);
    }
  };

  return (
    <div className="live-auctions-container">
      <h2 className="page-title">Live Auctions</h2>

      <div className="auctions-grid">
        {liveAuctions.length === 0 ? (
          <p className="no-auctions">No live auctions available.</p>
        ) : (
          liveAuctions.map((auction) => (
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

                {/* --- Bidding logic --- */}
                {allowBidding ? (
                  auction.status === "active" ? (
                    <button
                      className="bid-btn"
                      onClick={() => openBidModal(auction._id)}
                    >
                      Place Bid
                    </button>
                  ) : (
                    <p className="ended-text">Bidding Closed</p>
                  )
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bid Modal */}
      {bidModal.open && (
        <div className="bid-modal">
          <div className="bid-modal-content">
            <h3>Enter Your Bid</h3>
            <input
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              placeholder="Enter bid amount"
            />
            <div className="bid-modal-buttons">
              <button className="submit-btn" onClick={submitBid}>
                Submit Bid
              </button>
              <button className="cancel-btn" onClick={closeBidModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
