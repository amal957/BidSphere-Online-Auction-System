const express = require("express");
const { auth, isAdmin } = require("../utility/user");
const { getAllUsers, deleteUser, makeAdmin } = require("../controllers/usercontroller");

const router = express.Router();

// Routes
router.get("/all", auth, isAdmin, getAllUsers);
router.delete("/delete/:id", auth, isAdmin, deleteUser);
router.put("/makeadmin/:id",auth,isAdmin,makeAdmin)

module.exports = router;
