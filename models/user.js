const { types, required } = require("joi");
const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose");

const userSchema=new Schema({
    email:{
        type:String,
        required:true,
    },
//username and password will automatomatically added by passportlocalmongoose
});

userSchema.plugin(passportLocalMongoose); // this line will automatically add username and password

module.exports=mongoose.model("User",userSchema);
