const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  description: String,
  image: {
    url: String,
    filename: String,
  },
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  geometry: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
  },
  category: {
    type: [String],
  },
  likes: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

// Define post middleware to delete all reviews in listing
// Define post middleware to delete all reviews in listing
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ listing: listing._id });
    // Fallback: also delete by array if for some reason listing field is missing in review (legacy data)
    if (listing.reviews && listing.reviews.length > 0) {
      await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
  }
});

// Define pre middleware for deleteMany
listingSchema.pre(
  "deleteMany",
  { document: false, query: true },
  async function () {
    const listings = await this.model.find(this.getFilter()); // Get listings being deleted
    const reviewIds = listings.flatMap((listing) => listing.reviews); // Extract review IDs
    await Review.deleteMany({ _id: { $in: reviewIds } }); // Delete associated reviews
  }
);

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
