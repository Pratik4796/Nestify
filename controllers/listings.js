const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
  let { page = 1, limit = 9, category, q } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  let filter = {};

  if (category && category !== "undefined") {
    filter.category = category;
  }

  if (q && q !== "undefined") {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { location: { $regex: q, $options: "i" } },
    ];
  }

  try {
    const totalListings = await Listing.countDocuments(filter);
    const totalPages = Math.ceil(totalListings / limit);

    if (page > totalPages && totalPages > 0) page = totalPages;
    if (page < 1) page = 1;

    const skip = (page - 1) * limit;

    const listings = await Listing.find(filter).skip(skip).limit(limit);

    res.render("listings/index.ejs", {
      listings,
      pagination: {
        currentPage: page,
        totalPages,
        limit,
        total: totalListings,
      },
      q,
      category,
    });
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong fetching listings.");
    res.redirect("/");
  }
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: { path: "author" },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };

  if (req.body.listing.category) {
    newListing.category = req.body.listing.category;
  }

  await newListing.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }

  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }

  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
};
