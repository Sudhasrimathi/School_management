import React from "react";
import "./Awards.css"
import { GoPeople } from "react-icons/go";
import { GoBook } from "react-icons/go";
import { GoBookmark } from "react-icons/go";
import { GoTrophy } from "react-icons/go";


function Awards() {
    return (
        <div className="head_container">
        <div className="Awards_container">
            <div className="box">
                <div className="hero_icon">
                    <GoPeople size={50}/>
                </div>
                <h4 className="h-text">2,500+</h4>
                <p>Students</p>
            </div>
            <div className="box">
                <div className="hero_icon">
                    <GoBook size={50}/>
                </div>
                <h4 className="h-text">50+</h4>
                <p>Courses</p>
            </div>
            <div className="box">
                <div className="hero_icon">
                   
                    <GoTrophy size={50}/>
                </div>

                <h4 className="h-text">100+</h4>
                <p>Awards</p>
            </div>
            <div className="box">
                <div className="hero_icon">
                     <GoBookmark size={50}/>
                </div>
                <h4 className="h-text">200+</h4>
                <p>Achievements</p>
            </div>

        </div>
        </div>
    );
}
export default Awards;