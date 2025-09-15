import React from "react";
import './home.css'
import home from '../../assets/Home-Image.jpg'

// social icons
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
// services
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
// About
import { FaPlus } from "react-icons/fa";
// Portfolio
import img1 from '../../assets/portfolio-img1.png'
import img2 from "../../assets/portfolio-img2.png"
import img3 from "../../assets/portfolio-img3.png"
import img4 from "../../assets/portfolio-img4.png"
import { CgWebsite } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { FaAws } from "react-icons/fa";
import { FaWordpress } from "react-icons/fa";
// map
import map from "../../assets/map.png"
import { FaPhoneSquareAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
// footer
import usa from '../../assets/usa.png'
import uk from '../../assets/uk.png'
import canada from '../../assets/canada.png'
const Home = () => {
    return (
        <>
            <div className="body">
                <div className="home-body">
                    <img src={home} alt="" srcset="" className="home-img" />
                    <div className="right-content">
                        <div className="paragrphs">
                            <div className="two-par">
                                <h1 className="we">We are full Services</h1>
                                <h1 className="digital">Digital Marketing Agency</h1>
                            </div>
                            <h1 className="wel">Welcome to the Digital Impacts</h1>
                            <div className="par-bottom"></div>
                        </div>
                        <div className="right-bottom">
                            <div className="para">
                                <p>We partner with our clients with a team of professionals, we are able to provide</p>
                                <p>the best on our side. We strive to be leaders in digital marketing services worldwide</p>
                                <p>by revolutionizing the industry and setting new standards of professionalism and success.</p>
                            </div>
                            <button className="message">Message Us Now</button>
                        </div>
                    </div>
                </div>
                {/* services */}
                <div className="Services-body2">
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
                </div>
                {/* about us */}
                <div className="about-body2">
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
                {/* Portfolio */}
                <div className="portfolio-body2">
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
                </div>
                {/* map */}
                <div className="map-body">
                    <div className="map-head">
                        <h2 className="map-h1">Feel Free To <span>Contact</span> Us By Submitting</h2>
                        <h2 className="map-h2">Form Or Contact Live Support</h2>
                    </div>
                    <div className="map-inner">
                        <div className="map-left">
                            <img src={map} alt="" />
                            <div className="phone-envelope">
                                <div className="phone">
                                    <FaPhoneSquareAlt className="phone-icon" />
                                    <div className="phone-numbers">
                                        <h5>+447424997026</h5>
                                        <h5>+447900190002</h5>
                                    </div>
                                </div>
                                <div className="envelope">
                                    <FaEnvelope className="envelope-icon" />
                                    <h5>info@thedigitalimpacts.com</h5>
                                </div>
                            </div>
                        </div>
                        <div className="map-right">
                            <div className="form">
                                <div className="name">
                                    <label htmlFor="">Name</label>
                                    <input type="text" name="" id="" placeholder="your name" />
                                </div>
                                <div className="surname">
                                    <label htmlFor="">Surname</label>
                                    <input type="text" name="" id="" placeholder="your surname" />
                                </div>
                                <div className="email">
                                    <label htmlFor="">Email</label>
                                    <input type="email" name="" id="" placeholder="your email address" />
                                </div>
                                <div className="contactnumber">
                                    <label htmlFor="">Contact Number</label>
                                    <input type="text" name="" id="" placeholder="123-45-678" />
                                </div>
                            </div>
                            <button className="submit">Submit</button>
                        </div>
                    </div>
                </div>
                {/* Together */}
                <div className="together">
                    <div className="together-bottom"></div>
                    <div className="together-content">
                        <h1>Let’s Work Together</h1>
                        <div>
                            <p>Driving your business forward with strong marketing strategies</p>
                            <p>Get a free consultation to make this happen!</p>
                        </div>
                    </div>
                    <button className="connect">Connect</button>
                </div>
                {/* Footer */}
                <footer className="footer-bodyat-home">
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
export default Home;