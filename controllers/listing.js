const Listing=require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});

//index
module.exports.index=async(req,res)=>{

    const {location,title,country,search,category}=req.query;
    let filterConditions = {};

    // Apply search filter
    if (search) {
        filterConditions.$or = [
            { location: { $regex: search, $options: "i" } },
            { title: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } }
        ];
    }

    // Apply additional filters (like location, price, country)
    if (location) {
        filterConditions.location = { $regex: location, $options: "i" };
    }
    if (country) {
        filterConditions.country = { $regex: country, $options: "i" };
    }
    if (category) {
        filterConditions.category = category; // Add this line to filter by category
    }
   
    

    const allListings = await Listing.find(filterConditions);
    res.render("./listing/index.ejs",{allListings,location,title,country,category});        
}

//new
module.exports.renderNewForm=(req,res)=>{
    res.render("listing/new.ejs");
}

//show
module.exports.showListing=async(req,res,next)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id)
    .populate({path:"reviews",populate:{
        path:"author"
    },
})
    .populate("owner");
    if (!listing) {
        req.flash("error","listing you requested for does not exists!");
        res.redirect("/listings");
    }

    res.render("listing/show.ejs",{listing});
}

//create
module.exports.createListing=async(req,res,next)=>{

        let response= await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1,
        })
       .send()
        


        let url=req.file.path;
        let filename=req.file.filename;
        const newListing= new Listing(req.body.listing);

        newListing.geometry=response.body.features[0].geometry;

        newListing.owner=req.user._id;
        newListing.image={url,filename};
        await newListing.save();
        req.flash("success","New Listing Created!");
        res.redirect("/listings");

}

//edit
module.exports.rendereditForm=async(req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id);
    if (!listing) {
        req.flash("error","listing you requested for does not exists!");
        res.redirect("/listings");
    }

     let originalImageUrl = listing.image.url;
     originalImageUrl= originalImageUrl.replace("/upload","/upload/w_250");
     res.render("listing/edit.ejs",{listing,originalImageUrl});
}

//update
module.exports.updateListing=async(req,res)=>{
    
    let {id}=req.params;
    let listing= await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if(typeof req.file !== "undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename};
        await listing.save();
    }
     
    req.flash("success"," Listing Updated");
    res.redirect(`/listings/${id}`);
}

//delete
module.exports.deleteListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findOneAndDelete({_id:id});
    console.log(deletedListing);
    req.flash("success"," Listing Deleted!");
    res.redirect("/listings");
}

