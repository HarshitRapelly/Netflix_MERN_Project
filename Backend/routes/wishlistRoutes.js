const express= require("express");
const router=express.Router();
const validateToken= require("../middleware/validateTokenHandler");

const {getWishlist,addToWishlist,removeFromWishlist} = require("../controllers/wishlistController");

router.use(validateToken);

router.get('/',getWishlist);
router.post('/',addToWishlist);
router.delete('/:movieId',removeFromWishlist);

module.exports=router;