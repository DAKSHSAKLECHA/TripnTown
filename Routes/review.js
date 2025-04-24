const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapasync.js"); 
const ExpressError=require("../utils/ExpressError.js");
const { validateReview, isLoggedIn, isReviewAuthor } =require("../middleware.js");
const Listing=require("../models/listing");
const Review=require("../models/review");

const reviewcontroller=require("../controllers/reviews.js");



//Reviews
//post review route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewcontroller.createReview)
);
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewcontroller.deleteReview));



module.exports=router;