const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url: String,
    filename: String,
    // filename: String,
    // url: {
    //   type: String,
    //   default:
    //     "https://www.pexels.com/photo/white-boat-beside-tree-under-orange-sky-during-sunset-67566/",
    //   set: (v) =>
    //     v === ""
    //       ? "https://www.pexels.com/photo/white-boat-beside-tree-under-orange-sky-during-sunset-67566/"
    //       : v,
    // },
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
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
