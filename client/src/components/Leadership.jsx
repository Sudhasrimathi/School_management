import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Leadership.css"
import { FaChevronLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa6";
const leaderAPI = "http://localhost:5000/api/leadership";

function LeaderShip() {

  const [leader, setLeader] = useState([]);
  const [currentcount,setCurrentCount]  = useState(0)



  //useEffect 

  useEffect(() => {
    Get_LeaderShip();
  }, []);


  const Get_LeaderShip = async () => {
    try {

      const res = await axios.get(leaderAPI);
      setLeader(res.data);



    } catch (error) {
      console.error("Error detected in LeaderShip : ", error.message);
    }
  }

  console.log(leader);

  
   /// for card

    const prevSlide = () => {
  if(currentcount > 0){
    setCurrentCount(prev => prev - 1);
  }
}

      const nextSlide = () => {
  if(currentcount + 3 < leader.length){
    setCurrentCount(prev => prev + 1);
  }
}

  const visibleCard = leader.slice(currentcount, currentcount + 3);




  return (

    <div className="leader_ship_cointainer">

      <h6 className="font_title frist_titile">Our Leadership</h6>
      <p className="font_subtitle gray second_titile" >Experienced educators dedicated to student success</p>
      <div className="slider_container">
         <button onClick={prevSlide}  ><FaChevronLeft size={25}/>  </button>
        <div className="leader_ship_grid">
          {visibleCard.map((item) => (
            <div className="leader_ship_map" key={item._id}>
              <h1 className="initials">{item.initials}</h1>
              <h3>{item.name}</h3>
              <p>{item.role}</p>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
          <button onClick={nextSlide}><FaChevronRight size={25}/></button>
      </div>
    </div>
  );
}

export default LeaderShip;