import React from "react";
import './portfolio.css'
import img1 from '../../assets/portfolio-img1.png'
import img2 from "../../assets/portfolio-img2.png"
import img3 from "../../assets/portfolio-img3.png"
import img4 from "../../assets/portfolio-img4.png"
import { CgWebsite } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { FaAws } from "react-icons/fa";
import { FaWordpress } from "react-icons/fa";
// footer
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import usa from '../../assets/usa.png'
import uk from '../../assets/uk.png'
import canada from '../../assets/canada.png'
const Portfolio = () => {
    return (
        <>
            <div className="portfolio-body">
                <h1 className="por-h1">Projects We've Deliverd</h1>
                <p className="por-p">Over the past 10 years, we have designed and built a wide range of high-quality products from scratch. Our team has finished various web and mobile apps related to various spheres including e-learning, healthcare, e-commerce, advertising, augmented reality, action sports, finance and sharing economy.</p>
                <div className="por-boxes">
                    <div className="por-box1">
                        <div className="inner-box1">
                            <p>INDUSTRY</p>
                            <h2>REVIVE</h2>
                            <p>Revive Beauty Salon & Institute</p>
                            <div className="por-web">
                                <CgWebsite className="cg" /><p>WEB DEVELOPMENT</p>
                            </div>
                            <div className="por-quality">
                                <CgWebsite className="cg" /><p>QUALITY ASSURANCE</p>
                            </div>
                            <div className="react-aws">
                                <FaReact className="react" />
                                <FaAws className="aws" />
                            </div>
                        </div>
                        <a href="https://www.revivesalon.pk/*" target="blank"><img src={img1} alt="" className="por-img1" /></a>
                    </div>
                    <div className="por-box2">
                        <a href="https://voeuxcosmetics.com/" target="blank"><img src={img2} alt="" srcset="" /></a>
                        <div className="inner-box2">
                            <p>INDUSTRY</p>
                            <h2>Voeux</h2>
                            <p>Natural Skin Care</p>
                            <div className="por-web">
                                <CgWebsite className="cg" /><p>WEB DEVELOPMENT</p>
                            </div>
                            <div className="por-quality">
                                <CgWebsite className="cg" /><p>QUALITY ASSURANCE</p>
                            </div>
                            <div className="react-aws">
                                <FaWordpress className="react" />
                                <FaAws className="aws" />
                            </div>
                        </div>
                    </div>
                    <div className="por-box1">
                        <div className="inner-box1">
                            <p>INDUSTRY</p>
                            <h2>KINGZ</h2>
                            <p>Ecommerce Website</p>
                            <div className="por-web">
                                <CgWebsite className="cg" /><p>WEB DEVELOPMENT</p>
                            </div>
                            <div className="por-quality">
                                <CgWebsite className="cg" /><p>QUALITY ASSURANCE</p>
                            </div>
                            <div className="react-aws">
                                <FaWordpress className="react" />
                                <FaAws className="aws" />
                            </div>
                        </div>
                        <a href="https://kingz.com/" target="blank"><img src={img3} alt="" className="por-img1" /></a>
                    </div>
                    <div className="por-box2">
                        <a href="https://unifresh.com.au/" target="blank"><img src={img4} alt="" srcset="" /></a>
                        <div className="inner-box2">
                            <p>INDUSTRY</p>
                            <h2>Unifresh</h2>
                            <p>Fruit and Vegetable Retail Store</p>
                            <div className="por-web">
                                <CgWebsite className="cg" /><p>WEB DEVELOPMENT</p>
                            </div>
                            <div className="por-quality">
                                <CgWebsite className="cg" /><p>QUALITY ASSURANCE</p>
                            </div>
                            <div className="react-aws">
                                <FaReact className="react" />
                                <FaAws className="aws" />
                            </div>
                        </div>
                    </div>
                </div>
                {/* footer */}
                <footer className="footer-bodyat-porfolio">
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
            </div>
        </>
    )
}
export default Portfolio;