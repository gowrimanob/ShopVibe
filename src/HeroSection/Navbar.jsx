import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "../context/AuthContext";

import logo from "../assets/Images/Logo-bfly.png";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the profile dropdown on outside click - a small UX touch
  // that keeps the premium feel intentional rather than clunky.
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initial = user?.username?.charAt(0)?.toUpperCase() || "U";

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar-container">
      <nav className="navbar">
        <div className="logo">
          <NavLink to="/">
            <img src={logo} alt="WishBox" /><span>Shop Vibe</span>
          </NavLink>
        </div>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/ShopPage">Shop</NavLink>
          <NavLink to="/Customize">Customize</NavLink>
          <NavLink to="/Community">Community</NavLink>
          <NavLink to="/Contact">Contact</NavLink>
        </div>

        <div className="nav-auth">
          {isAuthenticated ? (
            <div className="profile-menu" ref={menuRef}>
              <button
                className="profile-trigger"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span className="profile-avatar">{initial}</span>
                <span className="profile-name">{user.username}</span>
                <span className={`profile-caret ${menuOpen ? "open" : ""}`}>
                  ▾
                </span>
              </button>

              {menuOpen && (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-header">
                    <span className="profile-avatar large">{initial}</span>
                    <div>
                      <p className="profile-dropdown-name">{user.username}</p>
                      <p className="profile-dropdown-email">{user.email}</p>
                    </div>
                  </div>
                  <button className="logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <NavLink to="/login" className="login-btn">
              Login
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
}
