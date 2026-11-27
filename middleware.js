const Listing = require("./models/listing");
const { listingSchema , reviewSchema} = require("./schema.js");
const ExpressError = require("./utils/expressErrors.js");
const Review = require("./models/review.js");
const { userSchema } = require("./schema.js");
const mongoose = require("mongoose");

module.exports.isValidObjectId = (req, res, next) => {
    const { id, reviewId } = req.params;
    const checkId = id || reviewId;
    if (checkId && !mongoose.Types.ObjectId.isValid(checkId)) {
        req.flash("error", "Invalid ID format");
        return res.redirect("/listings");
    }
    next();
};

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl; // Store the original
        req.flash("error", "You must be logged in to view this page!");
        return res.redirect("/user/login");
    }

    next();
};

module.exports.saveRedirect = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirect = req.session.redirectUrl;
        delete req.session.redirectUrl;

    }
    next();
};

module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not authorized ");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing = (req, res, next) => {

    // Convert a single checkbox value into an array
    if (req.body.deleteImages && !Array.isArray(req.body.deleteImages)) {
        req.body.deleteImages = [req.body.deleteImages];
    }

    const { error } = listingSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }

    next();
};

module.exports.validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        const errMsg = error.details.map(el => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    }
    next();
};

module.exports.isAuthor = async (req, res, next) => {
    let { id,reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You did not create this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.isUser = async (req, res, next) =>    {
    if (req.params.id !== res.locals.currUser._id.toString()) {
        req.flash("error", "You don't have permission to view this profile!");
        return res.redirect("/listings");
    }

    next();
};

module.exports.validateUser = (req, res, next) => {
    const { error } = userSchema.validate(req.body);

    if (error) {
        req.flash("error", error.details[0].message);
        return res.redirect("/user/signup");
    }

    next();
};