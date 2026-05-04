
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css"
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaSquareTwitter } from "react-icons/fa6";
import { FaCopyright } from "react-icons/fa6";
import { CgMail } from "react-icons/cg";
import { CgPin } from "react-icons/cg";
import { CgPhone } from "react-icons/cg";
import { Links } from "react-router-dom";



function Footer(){
     


    return(
        <div  className="Footer_container"> 
            <div className="Top_Section">
                <div className="section">
                    <p>Bright Future School</p>
                    <p>Empowering young minds with quality education and fostering excellence since 1995. Building tomorrow's leaders today.</p>
                    <div className="footer_icons">
                    <Link to="/"><FaSquareFacebook size={25} /></Link>
                    <Link to="/"><FaSquareInstagram size={25}/></Link>
                    <Link to="/"><FaSquareTwitter  size={25}/></Link>
                    </div>
                    </div>
                    
                    <div className="section" >
                        <p>Quick Links</p>
                        <div className="Footer_Nav">
                        <Link to="/">Home</Link>
                        <Link to="/about" >About us</Link>
                        <Link to="/academics">Academics</Link>
                         <Link to="/facilities">Facilities</Link>
                         <Link to="/admissions">admission</Link>
                        <Link to='/events'>Events</Link>
                        <Link to="/contact">Contact Us</Link>
                        </div>
                    </div>

                    <div className="section"  >
                        <p>Programs</p>
                        <p>Pre-Primary Education</p>
                        <p>Primary Education</p>
                        <p>Secondary Education</p>
                        <p>Sports & Activities</p>
                        <p>After School Programs</p>
                    </div>


                       <div className="section"  >
                        <p>Contact Us</p>
                        <div className="Fooder_Contact">
                           <p><CgPin size={20} /></p>
                            <p>123 Education Lane, Knowledge City, ED 12345</p>
                        </div>
                        <div className="Fooder_Contact" >
                             <p><CgPhone size={20} /></p>
                            <p>+1 (555) 123-4567</p>
                        </div>
                        <div className="Fooder_Contact">
                            <p><CgMail size={20} /></p>
                            <p>info@brightfuture.edu</p>
                        </div>
                    </div>  
             


            </div>
            <div className="Bottom_section">
                  <p><FaCopyright /></p>
                  <p>2026 Bright Future School. All rights reserved.</p>
            </div>
            

        </div>
    );
}


export default Footer;