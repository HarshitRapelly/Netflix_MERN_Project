const asyncHandler=require("express-async-handler");
const Wishlist= require("../models/wishlistModel");

const getWishlist= asyncHandler(async(req,res)=>{
    const movies = await Wishlist.find({user:req.user.id});
    res.status(200).json(movies);
})

const addToWishlist= asyncHandler(async(req,res)=>{
    const {movieId,title,posterPath,overview} = req.body;

    if(!movieId){
        res.status(400);
        throw new Error("Movie ID is required");
    }

    const exists = await Wishlist.findOne({user:req.user.id,movieId});
    if(exists){
        res.status(400);
        throw new Error("Movie already in wishlist");
    }

    const movie = await Wishlist.create({
        user:req.user.id,
        movieId,
        title,
        posterPath,
        overview,
    });

    res.status(201).json(movie);

})

const removeFromWishlist= asyncHandler(async(req,res)=>{
    const movie = await Wishlist.findOneAndDelete({user:req.user.id,movieId:req.params.movieId})

    if(!movie){
        res.status(404);
        throw new Error("Movie not found in wishlist");
    }
    res.status(200).json({message:"Movie removed successfully."})
})


module.exports={getWishlist,addToWishlist,removeFromWishlist};