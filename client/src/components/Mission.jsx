import React from "react";
import "./Mission.css"
import { FaBullseye, FaRocket, FaFlag } from 'react-icons/fa';
import { FaEye } from 'react-icons/fa';



function Mission(){


     return(

    <div className="Mission_Container">
        <div className="Left_Mission">
            <h1 className="Left_Icon">
              <FaBullseye size={25} /> {/* target / mission */}
      
               </h1>
            <h3>Our Mission</h3>
            <p>To provide a nurturing and challenging learning environment that
                 empowers students to reach their full potential academically, socially, and emotionally.</p>
            <p>We are committed to fostering critical thinking, creativity, and character
                 development while preparing students to become responsible global citizens who contribute positively to society.</p>

        </div>
        <div className="Right_Mission">
            <h1 className="Left_Icon"><FaEye size={25} /></h1>
            <h3>Our Vision</h3>
            <p>To be a leading educational institution 
                recognized for excellence in holistic education, innovation 
                in teaching methodologies, and commitment to student success.</p>
                <p>We envision a school community where every student discovers their passion, develops 
                    their talents, and becomes equipped with the knowledge, skills, and values 
                    needed to thrive in an ever-changing world.</p>

        </div>
           
    </div>


     );
}

export default Mission;