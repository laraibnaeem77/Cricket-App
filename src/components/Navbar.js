import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
<h2>🏏 Cricket App</h2>
      <div className="nav-links">
        <NavLink to="/players">Players</NavLink>
        <NavLink to="/teams">Teams</NavLink>
        <NavLink to="/matches">Matches</NavLink>
        <NavLink to="/tournaments">Tournaments</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
