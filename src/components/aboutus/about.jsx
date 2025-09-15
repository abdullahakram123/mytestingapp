import React from "react";
import './about.css'
import { FaPlus } from "react-icons/fa";
// footer
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import usa from '../../assets/usa.png'
import uk from '../../assets/uk.png'
import canada from '../../assets/canada.png'
const About = () => {
    return (
        <>
            <div className="about-body">
                <h1>EVERYTHING YOU NEED TO KNOW ABOUT</h1>

                <div className="about-par">
                    <div className="digital-impact">
                        <h2>THE DIGITAL IMPACTS</h2>
                        <p>The <span>Digital Impacts</span> create a perfect company for its customers. <span>Digital Impacts</span> offers the best services to ensure your business thrives online. Because we partner with our clients with a team of professionals, we can to provide the best on our side. We strive to be leaders in digital marketing services worldwide by revolutionizing the industry and setting new standards of professionalism and success</p>
                    </div>
                    <div className="our-vision">
                        <h2>OUR VISION</h2>
                        <p>We strive to be leaders in digital marketing services across the world by revolutionizing the industry and setting new standards of professionalism and success. Our vision is to become a top agency offering online marketing strategies, digital sales solutions, and internet brand management in the international business sphere.</p>
                    </div>
                    <div className="our-mission">
                        <h2>OUR MISSION</h2>
                        <p>Our mission is to partner with customers for their success as we create diverse client base including companies and individuals functioning in many different fields and economies. We will be best in providing consistently successful, unique, and forward-thinking digital marketing solutions that take into account the individual requirements and unique demands of each client.</p>
                    </div>
                </div>
                <div className="about-boxes">
                    <div className="domain">
                        <h2>10000<FaPlus className="plus" /></h2>
                        <h2>Domain Names Registered</h2>
                    </div>
                    <div className="website">
                        <h2>90000<FaPlus /></h2>
                        <h2>Websites Hosted</h2>
                    </div>
                    <div className="customer">
                        <h2>45000<FaPlus /></h2>
                        <h2>Customers</h2>
                    </div>
                </div>
            </div>
             {/* footer */}
                <footer className="footer-bodyat-about">
                    <div className="footer-top">
                        <div className="Company-container">
                            <h3>COMPANY</h3>
                            <div>
                                <ul className="company-li">
                                    <li><a className='footer-a' href="">About Us</a></li>
                                    <li><a className='footer-a' href="">Why Choose Us</a></li>
                                    <li><a className='footer-a' href="">Team</a></li>
                                    <li><a className='footer-a' href="">Pricing & Plans</a></li>
                                    <li><a className='footer-a' href="">Contacts</a></li>
                                    <li><a className='footer-a' href="">Investors</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="sevices-container">
                            <h3>SERVICES</h3>
                            <div>
                                <ul className="sevices-li">
                                    <li><a className='footer-a' href="">Web Design & Development</a></li>
                                    <li><a className='footer-a' href="">Why Choose us</a></li>
                                    <li><a className='footer-a' href="">Specialized SEO Services</a></li>
                                    <li><a className='footer-a' href="">Specialized Social Services</a></li>
                                    <li><a className='footer-a' href="">Specialized Graphical Services</a></li>
                                    <li><a className='footer-a' href="">Investors</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="resources-container">
                            <h3>RESOURCES</h3>
                            <div>
                                <ul className="resources-li">
                                    <li><a className='footer-a' href="">Portfolio</a></li>
                                    <li><a className='footer-a' href="">Terms of Services</a></li>
                                    <li><a className='footer-a' href="">Help & FAQ</a></li>
                                    <li><a className='footer-a' href="">Contact Us</a></li>
                                    <li><a className='footer-a' href="">Site Map</a></li>
                                    <li>
                                        <button className="follow"><h4>Follow Us</h4></button>
                                    </li>
                                    <li className="icons-li">
                                        <FaFacebookF className="facebook" />
                                        <FaInstagram className="insta" />
                                        <FaLinkedinIn className="linked" />
                                        <CiTwitter className="twitter" />
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="footer-mid">
                        <div className="usa">
                            <img src={usa} alt="" />
                            <h4>USA:</h4>
                            <p>1st Avenue, SW, Hickory,NC, USA</p>
                            <p>Email: info@thedigitalimpacts.com</p>
                        </div>
                        <div className="uk">
                            <img src={uk} alt="" />
                            <h4>UK:</h4>
                            <p>Oldham Greater Manchester, United Kingdom</p>
                            <p>Email: info@thedigitalimpacts.com</p>
                        </div>
                        <div className="canada">
                            <img src={canada} alt="" />
                            <h4>CANADA:</h4>
                            <p>92 Avenue, Surrey, BC, Canada</p>
                            <p>Email: info@thedigitalimpacts.com</p>
                        </div>
                    </div>
                    <div className="border-bottom"></div>
                    <div className="copyright">
                        <p>Copyright © 2022 The Digital Impacts. All rights reserved</p>
                    </div>
                </footer>
        </>
    )
}
export default About;