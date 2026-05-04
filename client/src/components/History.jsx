import React from "react";
import "./History.css";
import { GoBookmark } from "react-icons/go";


function History() {
    return (
        <div className="History_container">
            <div className="History_Grid">
                <div className="History_left">
                    <div className="left_content">
                    <h1>Our History</h1>
                    <p className="gray">Founded in 1995, Bright Future School has been at the forefront
                        of educational excellence for over three decades. What started as a small
                        institution with just 50 students has grown into a thriving educational community
                        serving over 2,500 students.</p>
                    <p className="gray">Throughout our journey, we have remained committed to our founding principles:
                        providing quality education that nurtures
                        not just academic excellence, but also character development,
                        creativity, and social responsibility.</p>
                    <p className="gray">
                        Our alumni have gone on to excel in various fields including medicine,
                        engineering, arts, business, and public service,
                        making significant contributions to society both nationally and internationally.
                    </p>
                  </div>
                </div>
                <div className="History_Right">
                    
                          <div className="right_content">
                            <div className="content">
                               <p className="content_icon"> <GoBookmark size={30}/></p>
                               <div className="text" >
                                   <h1>1995</h1>
                                   <p className="gray">School established with 50 students</p>
                               </div>
                               </div>
                                <div className="content">
                               <p className="content_icon" > <GoBookmark size={30}/></p>
                               <div className="text">
                                   <h1>2005</h1>
                                   <p className="gray" >Expanded to secondary education</p>
                               </div>
                               </div>
                                <div className="content">
                               <p className="content_icon" > <GoBookmark size={30}/></p>
                               <div className="text"  >
                                   <h1>2015</h1>
                                   <p className="gray" >Received National Excellence Award  </p>
                               </div>
                               </div  >
                                <div className="content">
                               <p className="content_icon" > <GoBookmark size={30}/></p>
                               <div className="text" >
                                   <h1>2026 </h1>
                                   <p className="gray"  >  Serving 2,500+ students with excellence </p>
                               </div>
                               </div>
                             

                          </div>
                    </div>
                     
                </div>

            </div>

    );
}

export default History;
