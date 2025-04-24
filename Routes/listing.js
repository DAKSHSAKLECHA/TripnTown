const express=require("express");
const router=express.Router();
const wrapAsync = require("../utils/wrapasync.js"); 
const Listing=require("../models/listing");
const {isLoggedIn, isOwner,validateListing}=require("../middleware.js");
const multer=require("multer");
const {storage}=require("../cloudConfig");
const upload=multer({storage});
const listingController=require("../controllers/listing.js");



// //home route
// router.get("/",(req,res)=>{
//     res.send("home")
// });

router
.route("/")
.get(wrapAsync(listingController.index)) //index route
.post(isLoggedIn,upload.single('listing[image]'),validateListing,wrapAsync(listingController.createListing)); //create route

//new route
router.get("/new",isLoggedIn,listingController.renderNewForm);


router
.route("/:id")
.get(wrapAsync(listingController.showListing)) //show route
.put(isLoggedIn,isOwner,upload.single('listing[image]'),validateListing,wrapAsync(listingController.updateListing))//update route
.delete(isLoggedIn,isOwner,wrapAsync(listingController.deleteListing));// delete route





//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.rendereditForm)
);


module.exports=router;