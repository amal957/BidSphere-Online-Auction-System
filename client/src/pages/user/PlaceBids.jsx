import React from "react";
import LiveAuctions from "./LiveAuctions";

export default function PlaceBids() {
  return (
    <div>
      <h2 style={{ color: "#FFD700" }} className="page-title">Place Bids</h2>
      <LiveAuctions allowBidding={true} />
    </div>
  );
}
