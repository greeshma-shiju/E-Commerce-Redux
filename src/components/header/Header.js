import { useState } from "react";
import './Header.css';
import prodImage1 from '../../assets/images/logo.jpg'
import {Link, NavLink} from 'react-router-dom';


function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src={prodImage1} height="50px" alt="Logo" />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
        
          <div className="mx-auto">
            <ul className="navbar-nav d-flex flex-row gap-3">
              <li className="nav-item">
                <NavLink to="/" className="nav-link">Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/Products" className="nav-link">Products</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/About" className="nav-link">About Us</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/Contact" className="nav-link">Contact Us</NavLink>
              </li>
               <li className="nav-item">
                <NavLink to="/Login" className="nav-link">Login</NavLink>
              </li> 
            </ul>
          </div>

    
          <NavLink to="/Cart" className="btn btn-outline-light position-relative ms-auto">
            <i className="bi bi-cart-fill"></i>
           
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Header;
