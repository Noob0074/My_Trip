const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapasync.js");
const { validateReview, isLoggedIn, isAuthor, isValidObjectId } = require("../middleware.js");
const reviewController = require("../controlllers/reviews.js");


//add
router.post("/", isLoggedIn, isValidObjectId, validateReview, wrapAsync(reviewController.createReview));

//delete
router.delete("/:reviewId", isLoggedIn, isValidObjectId, isAuthor, wrapAsync(reviewController.deleteReview));

module.exports = router;
