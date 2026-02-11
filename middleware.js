const { campgroundSchema, reviewSchema } = require('./schema')
const ExpressError = require('./ErrorHelpers/ExpressError')
const Campground = require('./models/campground');
const reviews = require('./models/review');


module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.returnTo = req.originalUrl;
        req.flash('error', 'You must be sign in!')
        return res.redirect('/login')
    }
    next();
}

module.exports.storeReturnTo = (req, res, next) => {
    if (req.session.returnTo) {
        res.locals.returnTo = req.session.returnTo;
    }
    next();
}


module.exports.validatecampground = (req, res, next) => {  // as a middleware route function add next must to check all information in there at servervside
    const { error } = campgroundSchema.validate(req.body)
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next()
    }
}

module.exports.isAuthor = async (req, res, next) => {      //middleware to not vie or do edit and update if you are not the owner
    const { id } = req.params;
    const campground = await Campground.findById(id)
    if (!campground.author.equals(req.user._id)) {
        req.flash('error', 'You do not have permission to do that!')
        return res.redirect(`/campgrounds/${id}`);
    }
    next()
}

module.exports.isReviewAuthor = async (req, res, next) => {      //middleware to not vie or do edit and update if you are not the owner
    const { id, reviewId } = req.params;
    const review = await reviews.findById(reviewId)
    if (!review.author.equals(req.user._id)) {
        req.flash('error', 'You do not have permission to do that!')
        return res.redirect(`/campgrounds/${id}`);
    }
    next()
}

module.exports.validateReview = (req, res, next) => {              // as a middleware route function add next must to check all information in there at servervside
    const { error } = reviewSchema.validate(req.body)
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next()
    }
}
