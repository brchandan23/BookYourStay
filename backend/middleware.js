const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const User = require("./models/user.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema, userSchema } = require("./schema.js");

module.exports.validateListing = (req, res, next) => {
  console.log(req.body);
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    console.log(error);
    console.log(errMsg);
    console.log("error listing ------");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};
module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    console.log(error);
    console.log(errMsg);
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.validateUser = (req, res, next) => {
  let { error } = userSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    return res.status(400).json({ message: errMsg });
  } else {
    next();
  }
};

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "You must be logged in." });
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  try {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner.equals(res.locals.currUser._id)) {
      return res.status(403).json({ message: "You are not the owner of this listing" });
    }
    next();
  } catch (err) {
    next(new ExpressError(400, "This Listing Page is not valid..."));
  }
};

module.exports.isOwnerAll = async (req, res, next) => {
  try {
    let { id } = req.params;
    console.log(id);
    let listing = await Listing.findOne({ owner: id });
    console.log(listing);
    if (!listing) {
      return res.status(404).json({ message: "You don't have any listings..." });
    }
    if (!listing.owner.equals(res.locals.currUser._id)) {
      return res.status(403).json({ message: "You are not the owner of this listing..." });
    }
    next();
  } catch (err) {
    next(new ExpressError(400, "This Listing Page is not valid..."));
  }
};

module.exports.isReviewAuthor = async (req, res, next) => {
  try {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
      return res.status(403).json({ message: "You are not the author of this review" });
    }
    next();
  } catch {
    next(new ExpressError(400, "This Review Page is not valid..."));
  }
};
module.exports.isReviewAuthorProfile = async (req, res, next) => {
  try {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
      return res.status(403).json({ message: "You are not the author of this review" });
    }
    next();
  } catch {
    next(new ExpressError(400, "This Review Page is not valid..."));
  }
};

module.exports.isReviewAll = async (req, res, next) => {
  try {
    let { id } = req.params;
    let review = await Review.findOne({ author: id });
    if (!review) {
      return res.status(404).json({ message: "You don't have any reviews..." });
    }
    if (!review.author.equals(res.locals.currUser._id)) {
      return res.status(403).json({ message: "You are not the author of this review..." });
    }
    next();
  } catch {
    next(new ExpressError(400, "This Review Page is not valid..."));
  }
};

module.exports.isProfileOwner = async (req, res, next) => {
  try {
    let { id } = req.params;
    let user = await User.findById(id);
    if (!user._id.equals(res.locals.currUser._id)) {
      return res.status(403).json({ message: "You are not the profile owner." });
    }
    next();
  } catch (err) {
    next(new ExpressError(400, "This Profile Page is not valid..."));
  }
};

module.exports.varifyEmail = async (req, res, next) => {
  let existingUser = await User.find({ email: `${req.body.email}` });
  if (existingUser.length == 0) {
    return next();
  }
  return res.status(400).json({ message: "Account with that email address already exists." });
};
module.exports.varifyUserEmail = async (req, res, next) => {
  let existingUser = await User.find({ email: `${req.body.email}` });
  if (existingUser.length == 0) {
    return next();
  }
  if (existingUser.length <= 1) {
    if (existingUser[0].email == req.user.email) {
      return next();
    }
  }
  return res.status(400).json({ message: "Account with that email address already exists." });
};

module.exports.verifyAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: "Forbidden: Admin access only" });
};
