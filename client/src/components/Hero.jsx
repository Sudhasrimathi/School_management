

import React from "react";
import "./Hero.css"

function Hero(){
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
            <button className="btn-primary">Apply Now →</button>
            <button className="btn-outline">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;