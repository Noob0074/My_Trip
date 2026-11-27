
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapasync.js");
const passport = require("passport");

const { saveRedirect,isLoggedIn,isUser } = require("../middleware.js");
const userController = require("../controlllers/users.js");
const { validateUser } = require("../middleware.js");


const authenticate = passport.authenticate("local", {
    failureRedirect: "/user/login",
    failureFlash: true
});

// Signup
router.route("/user/signup")
    .get(userController.renderSignup)
    .post(validateUser,wrapAsync(userController.signup));

// Login
router.route("/user/login")
    .get(userController.renderLogin)
    .post(saveRedirect, authenticate, userController.login);

// Logout
router.get("/user/logout", userController.logout);

// User profile
router.get("/users/:id",isLoggedIn,isUser, wrapAsync(userController.profile));

module.exports = router;
