import React from "react";
import "./Community.css";
import { useNavigate } from "react-router-dom";



function Community() {

    const navigate = useNavigate();

    const handleAdmission = () => {
        navigate('/admissions');
    }


    return (
        <div className="Community_container blue">
            <div className="community_content">
                <div className="community_items">
                    <h6 className="font_title white">Join Our Community Today</h6>
                    <p className="font_subtitle white">Admissions are now open for the 2026-2027 academic year.
                        <span>Start your child's journey to excellence.</span></p>
                    <button className="communit_btn  " onClick={handleAdmission}>Applay For Admissions</button>
                </div>
            </div>


        </div>


    );

}

export default Community;