import './index.css'
import { Link } from 'react-router'
import { useState, useEffect } from 'react'
import { FiSearch } from 'react-icons/fi'
import { FaGoogle, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { TailSpin } from 'react-loader-spinner';
import Cookies from 'js-cookie';
import axios from "axios";

const Popular = () => {
    const [popularMovies, setPopularMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getPopularMovies = async () => {
            const jwtToken= Cookies.get("jwt_token");

            try{
                const response= await axios.get(`${import.meta.env.VITE_API_URL}/api/movies/popular`,{
                    headers:{
                        Authorization: `Bearer ${jwtToken}`,
                    },
                })
                setPopularMovies(response.data);
            } catch(error){
                console.log("Error fetching popular movies:",error);
            }finally{
                setIsLoading(false);
            }

            
        }
        getPopularMovies();

    }, [])

    return (
        <>
            <div className="popular-container">
                <div className="popular-card1">
                    <Link to="/">
                        <h1 className="popular-h1">MOVIES</h1>
                    </Link>

                    <Link to="/">
                        <p className="popular-p1">Home</p>
                    </Link>
                    <Link to="/popular">
                        <p style={{ fontWeight: '500' }} className="popular-p1">Popular</p>
                    </Link>
                </div>
                <div className="popular-card1">
                    <Link to="/search"><FiSearch color="white" className="popular-search-icon"/></Link>
                    <Link to="/wishlist">
                        <p className="popular-p1"style={{marginLeft:'3px'}}>Wishlist</p>
                    </Link>
                    <Link to="/account"><img src="https://res.cloudinary.com/dgd7f5oj9/image/upload/v1751225515/Avatar_vowef8.png" alt='header-logo' className="popular-man-logo" /></Link>
                </div>
            </div>
            {isLoading ? (
                <div className="popular-loader-container" testid="loader">
                    <TailSpin
                        height="50"
                        width="50"
                        color="#D81F26"
                        ariaLabel="loading"
                        radius="1"
                        visible={true}
                    />
                </div>
            ) : (
    
                <div className="popular-movies-container2">
                    {popularMovies.map((each) => (
                        <Link to={`/movieitemdetails/${each.id}`} key={each.id} className="popular-movies-link">
                        <div className="popular-movies-card">
                            <img src={each.posterPath} className="popular-each-image" />
                        </div>
                        </Link>
                    ))}
                </div>
            )}
            <div className="popular-section-icon-card">
                <FaGoogle className="popular-icons-content" color="white" />
                <FaTwitter className="popular-icons-content" color="white"  />
                <FaInstagram className="popular-icons-content" color="white"  />
                <FaYoutube className="popular-icons-content" color="white"  />
            </div>
            <div className="popular-last-card">
                <p className="popular-page-p2">Contact Us</p>
            </div>
            
            
        </>
    )
}
export default Popular;