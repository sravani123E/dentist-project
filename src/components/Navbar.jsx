import React from "react";

const Navbar = ({ onNavigate, currentPage, isLoggedIn, onLogout }) => (
  <nav className="navbar-container">
    <div className="navbar-inner">
      <div className="navbar-logo" onClick={() => onNavigate('home')}>Healthcare</div>
      <ul className="navbar-links">
        <li className={currentPage === "home" ? "active" : ""} onClick={() => onNavigate("home")}><span className="navbar-link">Home</span></li>
        <li className={currentPage === "booked" ? "active" : ""} onClick={() => onNavigate("booked")}><span className="navbar-link">Booked</span></li>
        <li className={currentPage === "about" ? "active" : ""} onClick={() => onNavigate("about")}><span className="navbar-link">About</span></li>
        <li className={currentPage === "contact" ? "active" : ""} onClick={() => onNavigate("contact")}><span className="navbar-link">Contact</span></li>
      </ul>
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        {isLoggedIn ? (
          <button className="navbar-logout" onClick={onLogout}>Logout</button>
        ) : (
          <button className="navbar-login" onClick={() => onNavigate('home')}>Sign In</button>
        )}
      </div>
    </div>
  </nav>
);

export default Navbar;
