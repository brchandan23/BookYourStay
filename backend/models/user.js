const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = Schema({
  email: {
    type: String,
    required: true,
  },
  fName: {
    type: String,
    required: true,
  },
  lName: {
    type: String,
    // required: true
  },
  image: {
    url: String,
    filename: String,
  },
  role: {
    type: String,
    enum: ['guest', 'host', 'admin'],
    default: 'guest'
  },
  status: {
    type: String,
    enum: ['active', 'banned'],
    default: 'active'
  },
  createdByAdmin: {
    type: Boolean,
    default: false
  }
});

userSchema.plugin(passportLocalMongoose);

// Cascading Delete Middleware
// When a User is deleted, delete all their Listings and Reviews
userSchema.post("findOneAndDelete", async function (doc) {
  if (doc) {
    const Listing = require("./listing");
    const Review = require("./review");

    // Delete all listings owned by this user
    // This will trigger the Listing.post('findOneAndDelete') or pre('deleteMany') hooks if we used deleteMany on Listing model?
    // Actually, Listing.deleteMany will trigger Listing's pre('deleteMany') hook if defined.
    await Listing.deleteMany({ owner: doc._id });

    // Delete all reviews written by this user
    await Review.deleteMany({ author: doc._id });

    console.log(`Deleted user ${doc._id} and associated data.`);
  }
});

module.exports = mongoose.model("User", userSchema);
