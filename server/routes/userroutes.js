const express = require("express");
const { auth, isAdmin } = require("../utility/user");
const { getAllUsers, deleteUser } = require("../controllers/usercontroller");

const router = express.Router();

// Routes
router.get("/all", auth, isAdmin, getAllUsers);
router.delete("/delete/:id", auth, isAdmin, deleteUser);

module.exports = router;
