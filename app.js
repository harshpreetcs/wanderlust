const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");

const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';

main().then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));

app.get("/", (req,res) => {
    res.send('Hello World');
});

//listing route
app.get("/listings", async (req,res) => {
   const allListing = await Listing.find({});
   res.render("listings/index.ejs",{allListing});
});

//show route
app.get("/listings/:id",async (req,res) => {
    let {id} = req.params;
    // console.log(id);
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs",{listing});
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});
