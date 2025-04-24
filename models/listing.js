const mongoose=require("mongoose");
const Review = require("./review");
const Schema = mongoose.Schema;


const listingSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    image: {  // Change image field to store an object
        filename: { type: String },
        url: { type: String }
    },  
    price:{
        type:Number,
    },
    location:{
        type:String
    },
    country:{
        type:String
    },
    reviews:[
    {
        type:Schema.Types.ObjectId,
        ref:"Review",

    }
],
owner:{
    type:Schema.Types.ObjectId,
    ref:"User",
},
geometry:{
    type: {
        type: String, // Don't do `{ location: { type: String } }`
        enum: ['Point'], // 'location.type' must be 'Point'
        
      },
      coordinates: {
        type: [Number],
        
      },
},
category:{
     type:String,
     enum:["Trending","Mountains","Arctic","Farms","Lakes","Castles","Hotels","Camping","Cities","Historical monument"]
},

});

listingSchema.post("findOneAndDelete",async(listing)=>{

    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}});
     }
});
   

const Listing= mongoose.model("Listing",listingSchema);

module.exports=Listing;