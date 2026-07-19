const express = require("express");
const router = express.Router();
const validateToken = require("../middleware/validateTokenHandler");
const { getTrendingMovies, getOriginals,getPopularMovies, getSearchMovies, getMovieDetails } = require("../controllers/moviesController");


router.use(validateToken);

router.get("/trending", getTrendingMovies);
router.get("/originals", getOriginals);
router.get('/popular',getPopularMovies);
router.get('/search',getSearchMovies);
router.get('/movieitemdetails/:id',getMovieDetails)

module.exports = router;

