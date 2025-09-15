import React from "react";
import './services.css';
import realestate from '../../assets/Estate.jpg'
import commerce from '../../assets/Commerce.jpg'
import education from '../../assets/Education.jpg'
import fintech from '../../assets/Fintech.jpg'
import health from '../../assets/Health-Care.jpg'
import hospital from '../../assets/Hospitality.jpg'
import { FaCogs } from "react-icons/fa";
import { AiOutlineRocket } from "react-icons/ai";
import { MdViewCompact } from "react-icons/md";
import { TfiWrite } from "react-icons/tfi";
import { GiFeatherWound } from "react-icons/gi";
// footer
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import usa from '../../assets/usa.png'
import uk from '../../assets/uk.png'
import canada from '../../assets/canada.png'
const Services = () => {
    return (
        <>
            <div className="Services-body">
                <div className="services-h2">
                    <h2>We<span>Provide</span>The Best</h2>
                    <h2>Services With <span>Our</span></h2>
                    <h2><span>Developers</span></h2>
                </div>
                <div className="services-boxes">
                    <div className="services-boxtop">
                        <div className="digitalmar">
                            <h3>Digital Marketing</h3>
                            <FaCogs className="facogs" />
                            <p>The <span>Digital Impacts</span>have compiled a list of the best digital marketing companies in the world.</p>
                        </div>
                        <div className="webdev">
                            <h3>Web Development</h3>
                            <AiOutlineRocket className="rocket" />
                            <p>Web design services comprise the process of user interface <span>(UI)</span> and user experience <span>(UX)</span> design of any web-based solution.</p>
                        </div>
                        <div className="graphic">
                            <h3>Graphic Designing</h3>
                            <MdViewCompact className="compact" />
                            <p>Create visual concepts to communicate ideas that inspire and captivate consumers, creative thinking, an aptitude towards art and design</p>
                        </div>
                    </div>
                    <div className="services-boxbottom">
                        <div className="content">
                            <h3>Content Writter</h3>
                            <TfiWrite className="write" />
                            <p>That <span>content</span> can include blog posts, video or podcast scripts, ebooks or whitepapers, press releases, product category descriptions, landing page or social media</p>
                        </div>
                        <div className="seo">
                            <h3>SEO</h3>
                            <GiFeatherWound className="feather" />
                            <p>Help search engines find, crawl, and index your content efficiently. The website can become easily findable, more relevant and popular towards user search querie.</p>
                        </div>
                    </div>
                </div>
                <div className="industry">
                    <h3>Industries We</h3>
                    <h3><span>Work With</span></h3>
                    <p>We work as a technology partner for various industries Our expertise can be applied to the specific demands and nuances in your industry</p>
                </div>
                <div className="servicesimages">
                    <div className="imagesrow1">
                        <div className="real">
                            <img src={realestate} alt="" srcset="" className="servicesimg" />
                            <h3>REAL ESTATE</h3>
                        </div>
                        <div className="real">
                            <img src={education} alt="" className="servicesimg" />
                            <h3>EDUCATION</h3>
                        </div>
                        <div className="real">
                            <img src={commerce} alt="" className="servicesimg" />
                            <h3>COMMERCE</h3>
                        </div>
                    </div>
                    <div className="imagesrow1">
                        <div className="real">
                            <img src={hospital} alt="" srcset="" className="servicesimg" />
                            <h3>HOSPITALITY</h3>
                        </div>
                        <div className="real">
                            <img src={health} alt="" srcset="" className="servicesimg" />
                            <h3>HEALTHCARE</h3>
                        </div>
                        <div className="real">
                            <img src={fintech} alt="" srcset="" className="servicesimg" />
                            <h3>FINTECH</h3>
                        </div>
                    </div>
                </div>
            {/* footer */}
                <footer className="footer-body">
                    <div className="footer-top">
                        <div className="Company-container">
                            <h3>COMPANY</h3>
                            <div>
                                <ul className="company-li">
                                    <li><a className='footer-a'href="">About Us</a></li>
                                    <li><a className='footer-a'href="">Why Choose Us</a></li>
                                    <li><a className='footer-a'href="">Team</a></li>
                                    <li><a className='footer-a'href="">Pricing & Plans</a></li>
                                    <li><a className='footer-a'href="">Contacts</a></li>
                                    <li><a className='footer-a'href="">Investors</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="sevices-container">
                            <h3>SERVICES</h3>
                            <div>
                                <ul className="sevices-li">
                                    <li><a className='footer-a'href="">Web Design & Development</a></li>
                                    <li><a className='footer-a'href="">Why Choose us</a></li>
                                    <li><a className='footer-a'href="">Specialized SEO Services</a></li>
                                    <li><a className='footer-a'href="">Specialized Social Services</a></li>
                                    <li><a className='footer-a'href="">Specialized Graphical Services</a></li>
                                    <li><a className='footer-a'href="">Investors</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="resources-container">
                            <h3>RESOURCES</h3>
                            <div>
                                <ul className="resources-li">
                                    <li><a className='footer-a'href="">Portfolio</a></li>
                                    <li><a className='footer-a'href="">Terms of Services</a></li>
                                    <li><a className='footer-a'href="">Help & FAQ</a></li>
                                    <li><a className='footer-a'href="">Contact Us</a></li>
                                    <li><a className='footer-a'href="">Site Map</a></li>
                                    <li>
                                        <button className="follow"><h4>Follow Us</h4></button>
                                    </li>
                                    <li className="icons-li">
                                        <FaFacebookF  className="facebook"/>
                                        <FaInstagram  className="insta"/>
                                        <FaLinkedinIn  className="linked"/>
                                        <CiTwitter  className="twitter"/>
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
export default Services;