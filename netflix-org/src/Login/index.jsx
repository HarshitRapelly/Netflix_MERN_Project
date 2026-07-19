import "./index.css";
import { useState } from "react";
import { useNavigate } from "react-router";
import Cookies from "js-cookie";
import axios from "axios";
import { useWishlist } from "../WishlistContext";
import { Link } from "react-router";

const Login = () => {
  const navigate = useNavigate();
  const { clearWishlist } = useWishlist();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errormsg, setErrormsg] = useState("");
  const [isErrorMsg, setIsErrorMsg] = useState(false);

  const onSubmitForm = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/login`,
        { email, password },
        { headers: { "Content-Type": "application/json" } },
      );

      Cookies.set("jwt_token", response.data.accessToken);
      clearWishlist();
      navigate("/");
    } catch (error) {
      if (error.response) {
        setIsErrorMsg(true);
        setErrormsg(error.response.data.message);
      } else {
        setIsErrorMsg(true);
        setErrormsg("Something went wrong. Please try again.");
      }
    }
  };
  return (
    <div className="login-main-container">
      <h1 className="login-h1">NETFLIX</h1>
      <form className="login-card-container" onSubmit={onSubmitForm}>
        <h1 className="login-h2">Login</h1>

        <label htmlFor="email" className="login-label">
          EMAIL
        </label>
        <input
          type="email"
          id="email"
          className="login-input"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password" className="login-label">
          PASSWORD
        </label>
        <input
          type="password"
          id="password"
          className="login-input"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {isErrorMsg && <p className="login-error-msg">*{errormsg}</p>}
        <button className="login-section-btn" type="submit">
          Login
        </button>
        <div className="text-center">
          <Link to="/register">
            <button className="text-[white] mt-3 underline">Register</button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
