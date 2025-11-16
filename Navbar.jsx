import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.svg";

export default function Navbar(){
  const navigate = useNavigate();
  const goProfile = ()=> navigate("/profile");
  return (
    <header className="navbar" role="navigation" aria-label="Main Navigation">
      <div className="nav-left">
        <img src={Logo} alt="CourierPro" className="logo" />
        <div className="brand">CourierPro</div>
      </div>

      <nav className="nav-links" aria-label="Primary">
        <Link to="/">Home</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/tracking">Tracking</Link>
        <Link to="/status">Status</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <div className="nav-actions">
        <button className="btn-ghost" onClick={()=>navigate("/login")}>Login</button>
        <button className="btn" onClick={goProfile}>Profile</button>
      </div>
    </header>
  );
}
