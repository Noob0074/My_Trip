if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapasync.js");
const ExpressError = require("./utils/expressErrors.js");
const Listing = require("./models/listing.js");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const compression = require("compression");
const listingRouter = require("./routes/listings.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

// Compress responses for better performance
app.use(compression());

// Security headers. CSP is configured to permit the app's current trusted CDNs and Mapbox.
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://api.mapbox.com", "https://maps.googleapis.com"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com", "https://fonts.googleapis.com", "https://api.mapbox.com", "https://api.tiles.mapbox.com"],
            fontSrc: ["'self'", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com", "https://fonts.gstatic.com"],
            imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://res.cloudinary.com", "https://api.mapbox.com", "https://*.tiles.mapbox.com", "https://api.tiles.mapbox.com"],
            connectSrc: ["'self'", "https://api.mapbox.com", "https://events.mapbox.com", "https://*.tiles.mapbox.com", "https://cdn.jsdelivr.net"],
            workerSrc: ["'self'", "blob:"],
            objectSrc: ["'none'"],
            upgradeInsecureRequests: [],
        },
    },
}));

// Persist sessions in MongoDB so login sessions survive server restarts and work across instances.
const sessionOptions = {
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: "sessions",
        ttl: 7 * 24 * 60 * 60,
        autoRemove: "native",
        crypto: {
            secret: process.env.SESSION_SECRET,
        },
    }),
    secret: process.env.SESSION_SECRET || "dev-secret-change-in-production",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
    },
};

//session
app.set('trust proxy', 1);
app.use(session(sessionOptions));
//passport
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Flash must be registered before the limiter so its handler can redirect with a message.
app.use(flash());

// Limits repeated login and signup attempts without returning a raw error page.
const authLimiter = rateLimit({
    windowMs: 30 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: "Too many authentication attempts. Please try again in 30 minutes.",
    handler: (req, res, next, options) => {
        req.flash("error", options.message);
        const redirectUrl = req.path.includes("signup") ? "/user/signup" : "/user/login";
        return res.redirect(redirectUrl);
    },
});
app.use("/user/signup", authLimiter);
app.use("/user/login", authLimiter);

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});


//set
app.set('views', path.join(__dirname, 'views'));
app.set("view engine", "ejs");
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')))


// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});


// mongo connection
const mongoUrl = process.env.MONGO_URI || "mongodb://localhost:27017/database";

async function main() {
    await mongoose.connect(mongoUrl);
};

main()
    .then(() => {
        console.log("connected to database");
    })
    .catch((err) => {
        console.log(err);
    })



//routes
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);


//home
app.get("/", wrapAsync(async (req, res) => {
    const listings = await Listing.find({});
    res.render("home.ejs", { listings });
}));


//all
app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

//error handler
app.use((err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let { statusCode = 500 } = err;

    res.status(statusCode).render("error.ejs", { err });
});


