import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function AuctionBids() {
  const { id } = useParams();
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBids = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(`http://localhost:3000/auction/${id}/bids`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBids(data);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to fetch bids");
      } finally {
        setLoading(false);
      }
    };

    fetchBids();
  }, [id]);

  if (loading) return <p>Loading bids...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Bids for Auction</h2>
      {bids.length === 0 ? (
        <p>No bids placed yet.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border p-2">User</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {bids.map((bid) => (
              <tr key={bid._id}>
                <td className="border p-2">{bid.user.username}</td>
                <td className="border p-2">{bid.user.email}</td>
                <td className="border p-2">${bid.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
