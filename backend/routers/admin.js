const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { verifyAdmin } = require("../middleware");
// Assuming there is an authentication middleware like 'isLoggedIn' or 'verifyToken'
// The prompt mentions 'verifyToken' exists. I saw 'isLoggedIn' in middleware.js which uses req.isAuthenticated() (Passport session).
// I will use 'isLoggedIn' combined with 'verifyAdmin'.

const { isLoggedIn } = require("../middleware");

// All routes here are protected by login and admin check
router.use(isLoggedIn, verifyAdmin);

router.get("/stats", adminController.getStats);
router.get("/users", adminController.getUsers);
router.delete("/users/:id", adminController.deleteUser);
router.delete("/listings/:id", adminController.deleteListing);

module.exports = router;
