const Auction = require("../models/Auction");
const Bid = require("../models/Bid");
const { getIO } = require("../socket");
const mongoose=require('mongoose')
// Create Auction
exports.createAuction = async (req, res) => {
  try {
    const { title, description, startingPrice, endTime } = req.body;

    const auction = new Auction({
      title,
      description,
      startingPrice,
      currentPrice: startingPrice, 
      image: req.file ? `/uploads/${req.file.filename}` : null,
      startTime: new Date(),
      endTime,
      createdBy: req.user.userId,
      status: "pending",
    });

    await auction.save();
    res.json({ message: "Auction created successfully", auction });
  } catch (err) {
    console.error("Auction create error:", err);
    res.status(500).json({ error: "Failed to create auction" });
  }
};

// Get Pending Auctions (Admin)
exports.getPendingAuctions = async (req, res) => {
  try {
    const auctions = await Auction.find({ status: "pending" }).sort({ createdAt: -1 });
    res.json(auctions);
  } catch (err) {
    console.error("Error fetching pending auctions:", err);
    res.status(500).json({ error: "Failed to fetch pending auctions" });
  }
};

// Approve Auction (Admin)
exports.approveAuction = async (req, res) => {
  try {
    const auction = await Auction.findByIdAndUpdate(
      req.params.id,
      { status: "active" }, // status should match enum
      { new: true }
    );
    if (!auction) return res.status(404).json({ error: "Auction not found" });

    res.json({ message: "Auction approved", auction });
  } catch (err) {
    console.error("Approve error:", err);
    res.status(500).json({ error: "Failed to approve auction" });
  }
};

// Reject Auction (Admin)
exports.rejectAuction = async (req, res) => {
  try {
    const auction = await Auction.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    if (!auction) return res.status(404).json({ error: "Auction not found" });

    res.json({ message: "Auction rejected", auction });
  } catch (err) {
    console.error("Reject error:", err);
    res.status(500).json({ error: "Failed to reject auction" });
  }
};

// Get Live Auctions
exports.getLiveAuctions = async (req, res) => {
  try {
    const now = new Date();
    const auctions = await Auction.find({
      endTime: { $gt: now },
      status: "active",
    }).sort({ endTime: 1 });

    res.json(auctions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch auctions" });
  }
};

// Place Bid
exports.placeBid = async (req, res) => {
  try {
    const { bidAmount } = req.body;

    // Atomic update to ensure no race conditions
    const auction = await Auction.findOneAndUpdate(
      {
        _id: req.params.id,
        currentPrice: { $lt: bidAmount },
        endTime: { $gt: new Date() },
        status: "active",
      },
      {
        $set: {
          currentPrice: bidAmount,
          highestBidder: req.user.userId,
        },
      },
      { new: true }
    );

    if (!auction) {
      return res
        .status(400)
        .json({ error: "Invalid bid or auction has ended" });
    }

    // Save bid record
    const bid = new Bid({
      auction: auction._id,
      user: req.user.userId,
      amount: bidAmount,
    });
    await bid.save();

    // Real-time update
    getIO().to(auction._id.toString()).emit("bidUpdate", {
      auctionId: auction._id,
      newPrice: auction.currentPrice,
      highestBidder: req.user.userId,
    });

    res.json({ message: "Bid placed successfully", auction, bid });
  } catch (err) {
    console.error("Bid error:", err);
    res.status(500).json({ error: "Failed to place bid" });
  }
};


exports.getAuctionBids = async (req, res) => {
  const auctionId = req.params.id;
  if (!auctionId) return res.status(400).json({ error: "Auction ID is required" });

  if (!mongoose.Types.ObjectId.isValid(auctionId))
    return res.status(400).json({ error: "Invalid auction ID" });

  try {
    const bids = await Bid.find({ auction: auctionId })
      .populate("user", "username email")
      .sort({ amount: -1 });
    res.json(bids);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch bids" });
  }
};



exports.getAuctionWinner = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id).populate("highestBidder", "username email");
    if (!auction) return res.status(404).json({ error: "Auction not found" });

    if (new Date() < auction.endTime) {
      return res.status(400).json({ error: "Auction is still running" });
    }

    if (!auction.highestBidder) {
      return res.json({ message: "No bids placed, no winner" });
    }

    res.json({ winner: auction.highestBidder, finalPrice: auction.currentPrice });
  } catch (err) {
    res.status(500).json({ error: "Failed to get winner" });
  }
};

exports.getMyAuctions = async (req, res) => {
  try {
    const auctions = await Auction.find({ createdBy: req.user.userId }).sort({ createdAt: -1 });
    res.json(auctions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch your auctions" });
  }
};
