const mongoose = require("mongoose");
const data = require('./data.js');
const listing = require("../models/listing.js");


const mongoUrl = "mongodb://localhost:27017/database";

async function main() {
    await mongoose.connect(mongoUrl);
};

main()
    .then(() => {
        console.log("connected to database");
    })
    .catch((err) => {
        console.log(err);
    })


const initDb = async () => {
    await listing.deleteMany({});

    const listingsWithOwner = data.data.map((obj) => ({
        ...obj,
        owner: "6b037e910035f2f4460a21f3"
    }));

    await listing.insertMany(listingsWithOwner);

    console.log("database initialized");
};

initDb();
