const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");

router.get("/", async (req, res, next) => {
  try {
    const featured = await Listing.find({}).limit(3);
    res.render("home", { featured });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
