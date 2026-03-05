const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.profile = async (req, res) => {
  let allListing = await Listing.find({ owner: req.user._id })
    .populate("owner")
    .sort({ _id: -1 });
  let allReview = await Review.find({ author: req.user._id })
    .populate("listing")
    .sort({ _id: -1 });
  res.status(200).json({ listings: allListing, reviews: allReview });
};

module.exports.allListingDestroy = async (req, res, next) => {
  let { id } = req.params;
  let deleteListing = await Listing.deleteMany({ owner: id });
  res.status(200).json({ message: `Listing ${deleteListing.deletedCount} Deleted!` });
};
module.exports.profileDestroyListing = async (req, res, next) => {
  let { id } = req.params;
  let deleteListing = await Listing.findByIdAndDelete(id);
  res.status(200).json({ message: "Listing Deleted!" });
};

module.exports.allReviewDestroy = async (req, res, next) => {
  let { id } = req.params;
  let allReview = await Review.find({ author: id });
  for (const reviewOne of allReview) {
    await Listing.findByIdAndUpdate(reviewOne.listing, {
      $pull: { reviews: reviewOne._id },
    });
    await Review.findByIdAndDelete(reviewOne._id);
  }
  res.status(200).json({ message: `Reviews ${allReview.length} Deleted!` });
};

module.exports.profileDestroyReview = async (req, res, next) => {
  let { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  res.status(200).json({ message: "Review Deleted!" });
};
