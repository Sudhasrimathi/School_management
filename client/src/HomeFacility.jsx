import React, { useEffect, useState } from "react";
import axios from "axios";
import "./HomeFacility.css"
import { FaChevronLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa6";


const API = "http://localhost:5000/api/facilities";



function HomeFacility() {
   const  [facilities,setFacilities]= useState([]);
   const [currentcount,setCurrentCount] = useState(0);


   
//useEffect 

useEffect(()=>{
  GetFacility();
},[]);
      
      const GetFacility= async()=>{
        try{
          
           const res =    await axios.get(API);
           setFacilities(res.data)
        
        }catch(error ){
        console.error("Error detected in HomeFacility : " , error.message);
        }
      }


      /// for card

    const prevSlide = () => {
  if(currentcount > 0){
    setCurrentCount(prev => prev - 1);
  }
}

      const nextSlide = () => {
  if(currentcount + 3 < facilities.length){
    setCurrentCount(prev => prev + 1);
  }
}

  const visibleCard = facilities.slice(currentcount, currentcount + 3);

      
      

  return (
      <div className="HomeFacility_container">
               
               <h6 className="font_title frist_titile">World-Class Facilities</h6>
               <p className="font_subtitle gray second_titile" >We provide an enriching environment with modern facilities that support 
comprehensive education</p>

                <div className="slider_container">
               <button onClick={prevSlide}  ><FaChevronLeft size={25}/>  </button>
              
               <div className="HomeFacility_grid">  
                     {visibleCard.map((item)=>(
                        <div className="map" key={item._id}>
                            <img  src={item.image}  alt="image"  size={30} />
                             <h3>{item.title}</h3>
                            <p>{item. description}</p>               
                       </div>   
                     ))}
               </div>
               <button onClick={nextSlide}><FaChevronRight size={25}/></button>
             </div>


      </div>
  );
}

export default HomeFacility;



