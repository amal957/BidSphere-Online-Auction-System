require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const http = require("http");
const cron = require("node-cron");
const Auction = require("./models/Auction");
const { initSocket } = require("./socket");

const app = express();
const port = process.env.PORT || 5000;

// HTTP server for socket.io
const server = http.createServer(app);
const io = initSocket(server);

// Middleware
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.CONNECTION)
  .then(() => console.log(" MongoDB Connected"))
  .catch((err) => console.log("MongoDB Connection Error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("Hello Server");
});

app.use("/auth", require("./routes/auth"));
app.use("/protected", require("./routes/protected"));
app.use("/auction", require("./routes/auctionroutes"));
app.use("/user", require("./routes/userroutes"));

// Cron: Auto-close expired auctions
cron.schedule("* * * * *", async () => {
  try {
    const now = new Date();
    const expiredAuctions = await Auction.find({
      endTime: { $lt: now },
      status: "active",
    }).populate("highestBidder", "name email");

    for (const auction of expiredAuctions) {
      auction.status = "ended";
      await auction.save();

      io.to(auction._id.toString()).emit("auctionEnded", {
        auctionId: auction._id,
        winner: auction.highestBidder
          ? {
              id: auction.highestBidder._id,
              name: auction.highestBidder.name,
              email: auction.highestBidder.email,
            }
          : null,
        finalPrice: auction.currentPrice,
      });

      console.log(
        ` Auction ${auction._id} ended. Winner: ${
          auction.highestBidder ? auction.highestBidder.name : "No bids"
        }`
      );
    }
  } catch (err) {
    console.error("Auction auto-close error:", err);
  }
});

server.listen(port, () => {
  console.log(` Server running on port ${port}`);
});
