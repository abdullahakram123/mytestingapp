import React from "react";
import './navbar.css'
import logo from '../../assets/logo.png'
import { Link } from "react-router-dom";
const Navbar=()=>{
    return(
        <>
        <div className="nav">
        <nav>
            <img src={logo} alt="" srcset="" />
            <ul className="navbarul">
                <li className="nav-li"><Link to='/' className="ho">Home</Link></li>
                <li className="nav-li"><Link to='/services' className="ho">Services</Link></li>
                <li className="nav-li"><Link to='/about' className="ho">About Us</Link></li>
                <li className="nav-li"><Link to='/portfolio' className="ho">Portfolio</Link></li>
            </ul>
            <button className="contactus">Contact Us</button>
        </nav>
        <div className="nav-bottom"></div>
        </div>
        </>
    )
}
export default Navbar;