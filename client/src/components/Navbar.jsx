import "./Navbar.css"
import { FaUserGraduate } from "react-icons/fa";




function Navbar() {

  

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

       
             <ul className="navbar-links "> 
           
                 <li><a  className="s_font"   href="/">Home</a></li>
                 <li><a  className="s_font"   href="#">About Us</a></li>
                 <li><a  className="s_font"   href="#">Academics</a></li>
                 <li><a  className="s_font"   href="#">Facilities</a></li>
                 <li><a  className="s_font"   href="#">Gallery</a></li>
                 <li><a  className="s_font"   href="#">Admissions</a></li>
                 <li><a  className="s_font"   href="#">Events / Announcements</a></li>
                 <li><a  className="s_font"   href="#">Contact Us</a></li>
                 <li><a   className="s_font"  href="#">Admin</a></li>
            </ul>
          

        </div>

    </nav>
  )
}



export default Navbar