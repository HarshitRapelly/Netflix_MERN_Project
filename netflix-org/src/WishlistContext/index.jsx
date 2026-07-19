import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";

export const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

const WishlistProvider = ({ children }) => {
  const [wishlistMovies, setWishlistMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const jwtToken = Cookies.get("jwt_token");

  const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api`,
    headers: {
      Authorization: `Bearer ${jwtToken}`,
    },
  });

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await api.get("/wishlist");
        setWishlistMovies(res.data);
      } catch (err) {
        console.error("Error fetching wishlist: ", err);
      } finally {
        setLoading(false);
      }
    };
    if (jwtToken) {
      fetchWishlist();
    }
  }, [jwtToken]);

  const addToWishlist = async (movie) => {
    try {
      const res = await api.post("/wishlist", {
        movieId: movie.id,
        title: movie.title,
        posterPath: movie.posterPath,
        overview: movie.overview,
      });

      setWishlistMovies((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("Error adding to wishlist: ", err);
    }
  };

  const removeMovie = async (movieId) => {
    try {
      await api.delete(`/wishlist/${movieId}`);
      setWishlistMovies((prev) =>
        prev.filter((movie) => movie.movieId !== movieId),
      );
    } catch (err) {
      console.error("Error removing from wishlist: ", err);
    }
  };

  const isInWishlist = (movieId) => {
    return wishlistMovies.some((movie) => movie.movieId === movieId);
  };

  const clearWishlist = () => {
    setWishlistMovies([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistMovies,
        loading,
        addToWishlist,
        removeMovie,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export default WishlistProvider;
