const express = require("express");
const multer = require("multer");
const { auth, isAdmin } = require("../utility/user");
const {
  createAuction,
  getPendingAuctions,
  approveAuction,
  rejectAuction,
  getLiveAuctions,
  placeBid,
  getAuctionBids,
  getAuctionWinner,
  getMyAuctions,
} = require("../controllers/auctioncontroller");

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Routes
router.post("/create", auth, upload.single("image"), createAuction);
router.get("/pending", auth, isAdmin, getPendingAuctions);
router.post("/approve/:id", auth, isAdmin, approveAuction);
router.post("/reject/:id", auth, isAdmin, rejectAuction);
router.get("/live", getLiveAuctions);
router.post("/bid/:id", auth, placeBid);
router.get("/:id/bids", auth, getAuctionBids);
router.get("/:id/winner", auth, getAuctionWinner);
router.get("/my/auctions", auth, getMyAuctions);


module.exports = router;
