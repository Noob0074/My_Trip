const User = require("../models/user.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

// Render Signup
module.exports.renderSignup = (req, res) => {
    res.render("users/signup.ejs");
};

// Signup
module.exports.signup = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        const newUser = new User({ username, email });
        const regUser = await User.register(newUser, password);

        req.login(regUser, (err) => {
            if (err) {
                return next(err);
            }

            req.flash("success", "Successfully signed up!");
            return res.redirect("/listings");
        });

    } catch (err) {
        req.flash("error", err.message);
        return res.redirect("/user/signup");
    }
};
// Render Login
module.exports.renderLogin = (req, res) => {
    res.render("users/login.ejs");
};

// Login
module.exports.login = (req, res) => {
    req.flash("success", "Successfully logged in!");
    res.redirect(res.locals.redirect || "/listings");
};

// Logout
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.flash("success", "Successfully logged out!");
        res.redirect("/listings");
    });
};

// User Profile
module.exports.profile = async (req, res) => {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
        req.flash("error", "User not found!");
        return res.redirect("/listings");
    }

    const listings = await Listing.find({ owner: id });
    const reviews = await Review.find({ author: id }).populate("author");

    res.render("users/profile.ejs", {
        user,
        listings,
        reviews
    });
};