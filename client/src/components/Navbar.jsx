import { useState, useEffect } from "react";
import "./Navbar.css"
import { FaUserGraduate } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {

const [menuopen,setMenuOpen] = useState(false);
const [mobile,setMobile] = useState(window.innerWidth <= 768);

useEffect(()=>{

 const handleResize = () =>{
   setMobile(window.innerWidth <= 768);
 }

 window.addEventListener("resize",handleResize);

 return ()=> window.removeEventListener("resize",handleResize)

},[])

  return (

    <nav className="nav">
        <div className="nav_container">

            <div className="logo_container">
                <div className="nav_icon">
                    <FaUserGraduate size={40}/>
                </div>

                <div>
                <h3>Bright Future School</h3>
                <p>Excellence in Education</p>
                </div>
            </div>

            {mobile && (
            <div className="menu_icon" onClick={()=>setMenuOpen(!menuopen)}>
                 <FaBars size={28}/>
            </div>
            )}

            <ul className={`navbar-links ${mobile ? (menuopen ? "active" : "") : ""}`}>


                  <li><Link className="s_font" to="/">Home</Link></li>
                  <li><Link className="s_font" to="/about">About Us</Link></li>
                  <li><Link className="s_font" to="/academics">Academics</Link></li>
                  <li><Link className="s_font" to="/facilities">Facilities</Link></li>
                  <li><Link className="s_font" to="/admissions">Admissions</Link></li>
                 <li><Link className="s_font" to="/events">Events</Link></li>
                 <li><Link className="s_font" to="/contact">Contact Us</Link></li>
                <li><Link className="s_font" to="/admin">Admin</Link></li>

            </ul>

        </div>
    </nav>
  )
}

export default Navbar