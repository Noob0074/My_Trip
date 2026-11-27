const Listing = require('../models/listing.js');
const Review = require("../models/review.js");

module.exports.createReview = async (req, res) => {
    let { id } = req.params;
    const review = new Review(req.body.review);
    const listing = await Listing.findById(id);
    review.author = req.user._id;
    listing.reviews.push(review);
    await review.save();
    await listing.save();
    req.flash ("success", "Review added successfully!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteReview = async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash ("success", "Review deleted successfully!");
    res.redirect(`/listings/${id}`);
}