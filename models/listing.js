const mongoose = require('mongose');
const Schema = mongoose.schema;

const listingSchema = new Schema({
    title: String,
    desription: String,
    image: {
        type: String,
        set: (v) => v === "" ? "https://images.unsplash.com/photo-1797373140552-c0731d436a17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" : v,
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model('Listing',listingSchema);
module.exports = Listing; 