import React, { useEffect, useRef } from "react";
import "./navbar.css";
import logo from "../../assets/logo1.webp";
import search from "../../assets/search.png";
import bell from "../../assets/bell.png";
import profile from "../../assets/profile.png";
import caret from "../../assets/caret.png";
import { logout } from "../../firebase";
import { Link } from "react-router-dom";

const Home = () => {
  const navRef = React.useRef();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        navRef.current.classList.add("nav-black");
      } else {
        navRef.current.classList.remove("nav-black");
      }
    });
  }, []);
  return (
    <div ref={navRef} className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="logo" />
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/tv-shows">TV Shows</Link>
          </li>
          <li>
            <Link to="/movies">Movies</Link>
          </li>
          <li>
            <Link to="/new-popular">New & Popular</Link>
          </li>
          <li>
            <Link to="/my-list">My List</Link>
          </li>
          <li>
            <Link to="/browse-by-language">Browse By Language</Link>
          </li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search} alt="" className="icons" />
        <img src={bell} alt="" className="icons" />
        <div className="navbar-profile">
          <img src={profile} alt="" className="profile" />
          <img src={caret} alt="" className="profile profile1" />
          <div className="dropdown">
            <p
              onClick={() => {
                logout();
              }}
            >
              Sign out of Netflix
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
