import './index.css'
import { Link, useNavigate } from 'react-router'
import { FiSearch } from 'react-icons/fi'
import Cookies from 'js-cookie'
import { useState, useEffect } from 'react';
import { FaGoogle, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { TailSpin } from 'react-loader-spinner';
import { useWishlist } from '../WishlistContext';
import axios from 'axios';

const Account = () => {
    const { clearWishlist } = useWishlist();
    const [isLoading, setIsLoading] = useState(true);
    const [userEmail, setUserEmail] = useState("");
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    const onClickLogout = () => {
        Cookies.remove('jwt_token');
        clearWishlist();
        sessionStorage.clear();
        localStorage.clear();
        navigate('/login');
    };

    const onClickDeleteAccount = async () => {
        const token = Cookies.get('jwt_token');
        if (!token) {
            navigate('/login');
            return;
        }

        if (!window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
            return;
        }

        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/api/user/delete`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Account deleted successfully.");
            onClickLogout();
        } catch (err) {
            console.error("Failed to delete account:", err);
            alert("Failed to delete account. Please try again.");
        }
    };

    useEffect(() => {
        const token = Cookies.get('jwt_token');
        if (!token) {
            navigate('/login');
            return;
        }

        axios.get(`${import.meta.env.VITE_API_URL}/api/user/me`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(res => {
            setUserEmail(res.data.email);
            setUsername(res.data.username);
        })
        .catch(err => {
            console.error("Failed to fetch user:", err);
            onClickLogout();
        })
        .finally(() => {
            setTimeout(() => setIsLoading(false), 800);
        });
    }, []);

    return (
        <>
            <div className="account-container">
                <div className="account-card1">
                    <Link to="/"><h1 className="account-h1">MOVIES</h1></Link>
                    <Link to="/"><p className="account-p1">Home</p></Link>
                    <Link to="/popular"><p style={{ fontWeight: '500' }} className="account-p1">Popular</p></Link>
                </div>
                <div className="account-card1">
                    <Link to="/search"><FiSearch color="white" className="account-search-icon"/></Link>
                    <Link to="/wishlist"><p className="account-p1" style={{marginLeft:'3px'}}>Wishlist</p></Link>
                    <Link to="/account"><img src="https://res.cloudinary.com/dgd7f5oj9/image/upload/v1751225515/Avatar_vowef8.png" alt='header-logo' className="account-man-logo" /></Link>
                </div>
            </div>

            {isLoading ? (
                <div className="account-loader-container" testid="loader">
                    <TailSpin height="50" width="50" color="#D81F26" ariaLabel="loading" radius="1" visible={true}/>
                </div>
            ) : (
                <div className="account-container2">
                    <div className="account-card">
                        <h1 className="account-card-h1">Account</h1>
                        <div className="account-div1"></div>
                        <div className="account-div2">
                            <h1 className="account-div-h1">Membership:</h1>
                            <h1 className="account-div-h2">{userEmail || "Unknown Email"}</h1>
                        </div>
                        <div className="account-div2">
                            <h1 className="account-div-h1">Username:</h1>
                            <h1 className="account-div-h2">{username || "Unknown User"}</h1>
                        </div>
                        <div className="account-div2">
                            <h1 className="account-div-h1">Password:</h1>
                            <h1 className="account-div-h2">***********</h1>
                        </div>
                        <div className="account-div1"></div>
                        <div className="account-div2">
                            <h1 className="account-div-h1">Plan Details:</h1>
                            <h1 className="account-div-h2">Premium</h1>
                            <button className="account-btn1">Ultra HD</button>
                        </div>
                        <div className="flex flex-col justify-center">
                            <button onClick={onClickLogout} className="account-btn2">Logout</button>
                            <button onClick={onClickDeleteAccount} className="account-btn2">Delete</button>
                        </div>
                        
                        

                    </div>
                </div>
            )}

            <div className="account-container3">
                <div className="account-icons-card">
                    <FaGoogle color="white" className="account-icons-margin" />
                    <FaTwitter  color="white" className="account-icons-margin" />
                    <FaInstagram  color="white" className="account-icons-margin" />
                    <FaYoutube color="white" className="account-icons-margin" />
                </div>
                <p className="account-p2">Contact Us</p>
            </div>
        </>
    )
}
export default Account;
