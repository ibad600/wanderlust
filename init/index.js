const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// Connect to MongoDB
main()
  .then(() => {
    console.log("connected to mongoose server");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

let initDb = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6958090727181375cc2108a2",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDb();
