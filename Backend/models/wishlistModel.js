const mongoose=require("mongoose");

const wishlistSchema= mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    movieId:{
        type:String,
        required:true,
    },
    title:String,
    posterPath:String,
    overview:String,
    },
    {timestamps:true}
);

module.exports= mongoose.model("Wishlist",wishlistSchema);