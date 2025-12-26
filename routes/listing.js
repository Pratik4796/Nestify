const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// --- INDEX ROUTE ---
router.get(
  "/",
  wrapAsync(async (req, res, next) => {
    // Extract query parameters
    const q = req.query.q || "";
    const category = req.query.category || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 9;

    // Build filter object
    const filter = {};
    if (q) {
      filter.title = { $regex: q, $options: "i" };
    }

    /* TODO: Re-enable category filtering after seeding database.
       Currently showing all listings for demo purposes.
    */
    // if (category) {
    //   filter.category = category;
    // }

    // Pagination Calculation
    const total = await Listing.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);
    const currentPage = Math.max(1, Math.min(page, totalPages || 1));

    // Fetch Listings (using 'let' so we can modify it)
    let listings = await Listing.find(filter)
      .skip((currentPage - 1) * limit)
      .limit(limit);

    // --- DEMO TRICK: Random Shuffle ---
    // If a category is selected, we mix the listings randomly.
    // This makes every category tab look unique!
    if (category) {
      listings.sort(() => Math.random() - 0.5);
    }
    // ---------------------------------

    // Render Index View
    res.render("listings/index", {
      listings,
      pagination: {
        total,
        totalPages,
        currentPage,
        limit,
      },
      q,
      category,
    });
  })
);

// --- NEW ROUTE ---
router.get("/new", isLoggedIn, listingController.renderNewForm);

// --- CREATE ROUTE ---
router.post(
  "/",
  isLoggedIn,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(listingController.createListing)
);

// --- SHOW, UPDATE, DELETE ROUTES ---
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// --- EDIT ROUTE ---
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

module.exports = router;
