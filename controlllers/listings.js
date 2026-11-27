const Listing = require("../models/listing.js");

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const mapToken = process.env.MAP_TOKEN;

const geoCodingClient = mbxGeocoding({
    accessToken: mapToken
});

const deleteImage = require("../utils/cloudinary.js");


module.exports.index = async (req, res) => {

    let { location, minPrice, maxPrice, sort } = req.query;

    let filter = {};

    // Location filter
    if (location) {
        filter.location = { $regex: location, $options: "i" };
    }

    // Minimum price
    if (minPrice) {
        filter.price = { ...filter.price, $gte: Number(minPrice) };
    }

    // Maximum price
    if (maxPrice) {
        filter.price = { ...filter.price, $lte: Number(maxPrice) };
    }

    // Sorting
    let sortOption = {};

    if (sort === "low") {
        sortOption.price = 1;
    } else if (sort === "high") {
        sortOption.price = -1;
    }

    const allListings = await Listing.find(filter).sort(sortOption);

    res.render("./listings/index.ejs", {
        allListings,
        filters: req.query
    });
};

module.exports.renderNewForm = (req, res) => {
    res.render("./listings/new.ejs");
}

module.exports.showListings = async (req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id).populate({ path: "reviews", populate: { path: "author" } }).populate("owner");

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    res.render("./listings/show.ejs", { listing });
}

module.exports.createListings = async (req, res) => {

    let geoData = await geoCodingClient.forwardGeocode({
        query: `${req.body.listing.location}, ${req.body.listing.country}`,
        limit: 1
    }).send();

    if (geoData.body.features.length === 0) {
        req.flash("error", "Location not found!");
        return res.redirect("/listings/new");
    }

    // Get uploaded images
    const images = req.files.map(file => ({
        url: file.path,
        filename: file.filename
    }));

    // Create listing
    const newListing = new Listing(req.body.listing);

    newListing.owner = req.user._id;
    newListing.images = images;
    newListing.geometry = geoData.body.features[0].geometry;

    await newListing.save();

    req.flash("success", "Listing added successfully!");

    res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    req.flash("success", "Listing edited successfully!");
    res.render("./listings/edit.ejs", { listing });
}




module.exports.updateListings = async (req, res) => {

    let { id } = req.params;

    let listing = await Listing.findById(id);

    // 1. Delete selected images from Cloudinary and MongoDB
    if (req.body.deleteImages) {

        let imagesToDelete = Array.isArray(req.body.deleteImages)
            ? req.body.deleteImages
            : [req.body.deleteImages];

        // Only delete images that belong to this listing
        let validImages = listing.images.filter(image =>
            imagesToDelete.includes(image.filename)
        );

        // Delete from Cloudinary
        for (let image of validImages) {
            await deleteImage(image.filename);
        }

        // Delete from MongoDB array
        listing.images = listing.images.filter(image =>
            !imagesToDelete.includes(image.filename)
        );
    }

    // 2. Geocoding
    let geoData = await geoCodingClient.forwardGeocode({
        query: `${req.body.listing.location}, ${req.body.listing.country}`,
        limit: 1
    }).send();

    if (geoData.body.features.length === 0) {
        req.flash("error", "Location not found!");
        return res.redirect(`/listings/${id}/edit`);
    }

    // 3. Update listing details
    listing.set(req.body.listing);

    // 4. Update coordinates
    listing.geometry = geoData.body.features[0].geometry;

    // 5. Add newly uploaded images
    if (req.files && req.files.length > 0) {

        let newImages = req.files.map(file => ({
            url: file.path,
            filename: file.filename
        }));

        listing.images.push(...newImages);
    }

    // 6. Save listing
    await listing.save();

    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
};


module.exports.deleteListings = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    if (listing && listing.images) {
        for (let image of listing.images) {
            await deleteImage(image.filename);
        }
    }

    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted successfully!");
    res.redirect("/listings");
}