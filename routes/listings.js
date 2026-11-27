const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapasync.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const multer = require("multer");
const cloudConfig = require("../cloudConfig.js");
const upload = multer({ storage: cloudConfig.storage });



const { isLoggedIn, validateListing, isOwner, isValidObjectId } = require("../middleware.js");
const { index, renderNewForm, showListings, createListings, renderEditForm, updateListings, deleteListings } = require("../controlllers/listings.js")

//create & all listings
router.route("/")
    .get(wrapAsync(index))
    .post(isLoggedIn, upload.array("images", 5), validateListing, wrapAsync(createListings));

//new form
router.get("/new", isLoggedIn, renderNewForm);

//show & update & delete
router.route("/:id")
    .get(isValidObjectId, wrapAsync(showListings))
    .put(
        isLoggedIn,
        isOwner,
        upload.array("listing[images]", 5),
        validateListing,
        wrapAsync(updateListings)
    )
    .delete(isLoggedIn, isOwner, wrapAsync(deleteListings));

//edit form
router.get("/:id/edit", isLoggedIn, isValidObjectId, isOwner, wrapAsync(renderEditForm));

module.exports = router;