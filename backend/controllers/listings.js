const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res, next) => {
  const { category, search } = req.query;
  let query = {};

  if (category) {
    query.category = category;
  }

  if (search) {
    const searchInput = search.trim().replace(/\s+/g, " ");
    query.$or = [
      { title: { $regex: searchInput, $options: "i" } },
      { category: { $regex: searchInput, $options: "i" } },
      { country: { $regex: searchInput, $options: "i" } },
      { location: { $regex: searchInput, $options: "i" } },
    ];
  }

  let listings = await Listing.find(query).sort({ _id: -1 });

  // Special case for price search from old logic if nothing else is found
  if (listings.length === 0 && search) {
    const priceQuery = parseInt(search.trim(), 10);
    if (!isNaN(priceQuery)) {
      listings = await Listing.find({ price: { $lte: priceQuery } }).sort({ price: 1 });
    }
  }

  res.status(200).json(listings);
};

module.exports.createListing = async (req, res, next) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: `${req.body.listing.location},${req.body.listing.country}`,
      limit: 1,
    })
    .send();
  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };
  newListing.geometry = response.body.features[0].geometry;
  await newListing.save();
  res.status(201).json(newListing);
};

module.exports.showListing = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");

  if (!listing) {
    return res.status(404).json({ message: "Listing you requested for does not exist!" });
  }
  res.status(200).json(listing);
};

module.exports.updateListing = async (req, res, next) => {
  let { id } = req.params;

  const listing = await Listing.findById(id);
  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  // Update listing properties from request body
  Object.assign(listing, req.body.listing);

  // If there's a new location, geocode it
  if (req.body.listing.location || req.body.listing.country) {
    let response = await geocodingClient
      .forwardGeocode({
        query: `${req.body.listing.location || listing.location},${req.body.listing.country || listing.country}`,
        limit: 1,
      })
      .send();
    if (response && response.body && response.body.features && response.body.features.length > 0) {
      listing.geometry = response.body.features[0].geometry;
    }
  }

  // If there's a new file, update the image
  if (req.file) {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
  }

  await listing.save();

  res.status(200).json(listing);
};

module.exports.destroyListing = async (req, res, next) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  if (!deletedListing) {
    return res.status(404).json({ message: "Listing not found" });
  }
  res.status(200).json({ message: "Listing Deleted!" });
};

module.exports.toggleLike = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  const userId = req.user._id;
  const isLiked = listing.likes.includes(userId);

  if (isLiked) {
    // Unlike
    listing.likes.pull(userId);
  } else {
    // Like
    listing.likes.push(userId);
  }

  await listing.save();

  res.status(200).json({
    message: isLiked ? "Unliked" : "Liked",
    isLiked: !isLiked,
    likesCount: listing.likes.length
  });
};
