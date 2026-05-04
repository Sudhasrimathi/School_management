

import React from "react";
import "./Hero.css"
import { useNavigate } from "react-router-dom";

function Hero(){
     const navigate  = useNavigate();


    const handleAdmission = ()=>{
          navigate('/admissions');
    }

    const handleContact = ()=>{
          navigate('/contact');
    }
  

  return(
       <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>Welcome to Bright Future School</h1>
          <p>
            Nurturing young minds, inspiring excellence, and building
            tomorrow's leaders
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={handleAdmission} >Apply Now →</button>
            <button className="btn-outline" onClick={handleContact}>Contact Us</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;