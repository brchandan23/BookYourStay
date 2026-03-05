const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const {
  isLoggedIn,
  isProfileOwner,
} = require("../middleware");

const userController = require("../controllers/users");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router.post("/signup", wrapAsync(userController.signUser));

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.status(401).json({ message: info.message || "Invalid username or password" });
    }
    req.logIn(user, function (err) {
      if (err) {
        return next(err);
      }
      return userController.loginUser(req, res, next);
    });
  })(req, res, next);
});

router.get("/me", isLoggedIn, userController.getCurrentUser);

router.get("/logout", userController.logoutUser);

router.post(
  "/update-password/:id",
  isLoggedIn,
  isProfileOwner,
  wrapAsync(userController.updatePassword)
);

router.post(
  "/update-account/:id",
  isLoggedIn,
  isProfileOwner,
  wrapAsync(userController.updateAccount)
);

router.post(
  "/update-image/:id",
  isLoggedIn,
  isProfileOwner,
  upload.single("image"),
  wrapAsync(userController.updateImage)
);

router.delete(
  "/delete/:id",
  isLoggedIn,
  isProfileOwner,
  wrapAsync(userController.deleteAccount)
);

module.exports = router;
