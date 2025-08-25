const mongoose = require("mongoose");

const auctionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: String, // store image URL or path
  startingPrice: {
    type: Number,
    required: true,
  },
  currentPrice: {
    type: Number,
    default: 0,
  },
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
    required: true,
  },
  highestBidder: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: "User" 
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: String,
    enum: ["active", "ended", "pending"],
    default: "pending",
  },
}, { timestamps: true });

module.exports = mongoose.model("Auction", auctionSchema);
