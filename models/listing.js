const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true

    },

    description: {
        type: String
    },

    images: [
        {
            url: {
                type: String,
                required: true
            },
            filename: {
                type: String,
                required: true
            }
        }
    ],

    price: {
        type: Number
    },

    location: {
        type: String
    },

    country: {
        type: String
    },

    reviews: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
    }],

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    geometry: {
        type: {
            type: String,
            enum: ["Point"],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },

}, {
    timestamps: true
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } }); // Delete all reviews associated with the deleted listing
    }
});

// Indexes for performance
listingSchema.index({ location: 'text' });
listingSchema.index({ price: 1 });
listingSchema.index({ country: 1 });

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
