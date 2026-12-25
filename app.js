const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';

main().then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}


app.get("/testListing",async () => {
    let sampleData = new Listing({
        title:"shimla",
        decription: "helo",
        price: 34,
        location : "Goa",
        country: "India",
    });

    await sampleData.save();
    console.log("sample save");
});

app.get("/", (req,res) => {
    res.send('Hello World');
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});
