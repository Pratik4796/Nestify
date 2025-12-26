const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

//const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const MONGO_URL =
  "mongodb+srv://pratikpatil4796:pratik123@nestify.kccfwld.mongodb.net/nestify?appName=Nestify";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    console.log("Old listings deleted");
    initData.data = initData.data.map((obj) => ({
      ...obj,
      owner: "690aae1d0fbb554342df8c30",
    }));
    await Listing.insertMany(initData.data);
    console.log("Data was initialized with original Unsplash images");
  } catch (err) {
    console.error("Error while initializing DB:", err);
  } finally {
    mongoose.connection.close();
  }
};

initDB();
