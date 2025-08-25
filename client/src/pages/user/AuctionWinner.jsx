import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function AuctionWinner() {
  const { id } = useParams();
  const [winner, setWinner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWinner = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(`http://localhost:3000/auction/${id}/winner`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("Winner API Response:", data);
        setWinner(data);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to get winner");
      } finally {
        setLoading(false);
      }
    };

    fetchWinner();
  }, [id]);

  if (loading) return <p>Loading winner...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Auction Winner</h2>
      {winner?.winner ? (
        <div>
          <p><strong>Name:</strong> {winner.winner.username}</p>
          <p><strong>Email:</strong> {winner.winner.email}</p>
          <p><strong>Final Price:</strong> ${winner.finalPrice}</p>
        </div>
      ) : (
        <p>{winner?.message || "No winner yet."}</p>
      )}
    </div>
  );
}
