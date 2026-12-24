const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    pricePerNight: {
        type: Number,
        required: true
    },

    images: {
        type: [String],
        default: []
    },

    maxGuests: {
        type: Number,
        required: true
    },

    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
