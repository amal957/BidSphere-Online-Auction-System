import React, { useState } from "react";
import axios from "axios";
import "./CreateAuction.css";

export default function CreateAuction() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startingPrice, setStartingPrice] = useState("");
  const [endTime, setEndTime] = useState("");
  const [image, setImage] = useState(null);

  const createAuction = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("startingPrice", startingPrice);
      formData.append("endTime", endTime);
      if (image) formData.append("image", image);

      await axios.post("http://localhost:3000/auction/create", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setTitle("");
      setDescription("");
      setStartingPrice("");
      setEndTime("");
      setImage(null);
      alert("Auction created successfully!");
    } catch (err) {
      console.error("Create Auction error:", err.response?.data || err.message);
      alert(err.response?.data?.error || "Failed to create auction");
    }
  };

  return (
    <div className="create-auction-container">
      <h2 className="page-title">Create Auction</h2>
      <form onSubmit={createAuction} className="auction-form">
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter auction title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          placeholder="Enter auction description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
        ></textarea>

        <label>Starting Price ($)</label>
        <input
          type="number"
          placeholder="Enter starting price"
          value={startingPrice}
          onChange={(e) => setStartingPrice(e.target.value)}
          required
        />

        <label>End Time</label>
        <input
          type="datetime-local"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          required
        />

        <label>Image (optional)</label>
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />

        <button type="submit" className="submit-btn">
          Create Auction
        </button>
      </form>
    </div>
  );
}
