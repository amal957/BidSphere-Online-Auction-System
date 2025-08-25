import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Auctions.css";

export default function Auctions() {
  const [pendingAuctions, setPendingAuctions] = useState([]);

  useEffect(() => {
    fetchPendingAuctions();
  }, []);

  const fetchPendingAuctions = async () => {
    try {
      const res = await axios.get("http://localhost:3000/auction/pending", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setPendingAuctions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const approveAuction = async (id) => {
    await axios.post(`http://localhost:3000/auction/approve/${id}`, {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    fetchPendingAuctions();
  };

  const rejectAuction = async (id) => {
    await axios.post(`http://localhost:3000/auction/reject/${id}`, {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    fetchPendingAuctions();
  };

  return (
    <div>
      <h2 style={{color:"#FFD700"}}>Pending Auctions</h2>
      <table className="auction-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Description</th>
            <th>Starting Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pendingAuctions.map((auction) => (
            <tr key={auction._id}>
              <td>{auction.image && (
              <img
                src={`http://localhost:3000${auction.image}`}
                alt={auction.title}
                className="table-image"
              />
            )}</td>
              <td>{auction.title}</td>
              <td>{auction.description}</td>
              <td>{auction.startingPrice}</td>
              <td>
                <button onClick={() => approveAuction(auction._id)}>Approve</button><br /><br />
                <button onClick={() => rejectAuction(auction._id)}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
