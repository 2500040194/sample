import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Register</Link> | 
      <Link to="/admin">Admin Login</Link> | 
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
};

export default Navbar;