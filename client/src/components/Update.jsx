
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Update.css";
import { FaChevronLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";

const  updateAPI = "http://localhost:5000/api/updates";

const routes = {
    facility: "/facilities",
    events:"/events",
    admission:"/admissions",
    academic:"academics"
}

function Update(){
const [update,setUpdate] = useState([]);
const [count,setCount] = useState(0);
  const [currentcount,setCurrentCount] = useState(0);


//fetch the data 
useEffect(()=>{
GetUpdate();
},[]
);

// Get    
 const GetUpdate = async()=>{

    try{
        const res  =  await axios.get(updateAPI);
        setUpdate(res.data);
        

    }catch(error){
        console.error('error find in update component GetUpdate :'+error.message)
    }    
 }
//  console.log(update)



 /// for silde  
     const prevSlide = () => {
  if(currentcount > 0){
    setCurrentCount(prev => prev - 1);
  }
}

     const nextSlide = () => {
  if(currentcount + 3 < update.length){
    setCurrentCount(prev => prev + 1);
  }
}

const visibleCard = update.slice(currentcount, currentcount + 3);



  return(

   <div  className="Update_container">
          
               <h6 className="font_title frist_titile">Latest Updates</h6>
               <p className="font_subtitle gray second_titile" >Stay informed about our latest events and announcements</p>
        <div className="slider">

              <button onClick={prevSlide} ><FaChevronLeft size={25}/>  </button>
            <div className="Update_grid">
         {
         visibleCard.map((item)=>(
               <div  className="Update_map" key={item._id}>
               <h5>{item.title} </h5>
               <h3 className="subtile_font">{item.subtitle}</h3>
               <p className="des_font gray">{item.description}</p>
               <div className="update_link"> 
               <Link  className="maplink" to={routes[item.type] || '/'}>Learn more</Link>
               <p className="s_icon gray"><FaArrowRightLong size={20}/></p>
               </div>
               </div>
                
         ))

         }
         </div>
          <button onClick={nextSlide}><FaChevronRight size={25}/></button>
         </div>

   </div>


  );


}


export default  Update;