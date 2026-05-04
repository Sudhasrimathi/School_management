import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Admin.css";


const API = "http://localhost:5000/api/facilities";
const updateAPI = "http://localhost:5000/api/updates";
const leaderAPI = "http://localhost:5000/api/leadership";

function Admin() {

   const [title, setTitle] = useState("");
   const [description, setDescription] = useState("");
   const [image, setImage] = useState("");
   const [editid, setEditId] = useState(null);
   const [facilities, setFacilities] = useState([]);

   ///for Latest Updates

   const [Updates, setUpdates] = useState([]);
   const [updatetitle, setUpdateTitle] = useState("");
   const [updatesubtitle, setUpdateSubTitle] = useState("");
   const [updatedescription, setUpdateDescription] = useState("");
   const [updateEditid, setUpdateEditId] = useState(null);
   const [type, setType] = useState("facility");



   // for Leader_Ship

   const [initial, setInitial] = useState("");
   const [name, setName] = useState("");
   const [role, setRole] = useState("");
   const [leaderdescription, setLeaderDescription] = useState("");
   const [leaderdata, setLeaderdata] = useState([]);
   const [leaderid, setLeaderId] = useState(null);






   //useEffect
   useEffect(() => {
      GetFacility();
      getUpdate();
      Get_LeaderShip();

   }, []);



   //Post 
   const createFacility = async (data) => {
      try {
         await axios.post(API, data)
      } catch (error) {
      }
   }
   //Get
   const GetFacility = async () => {
      try {
         const res = await axios.get(API)
         setFacilities(res.data);
      } catch (error) {
         console.error("Error is detected at get ", error.message)
      }
   }

   //Delete
   const DeleteFacility = async (id) => {
      try {
         await axios.delete(`${API}/${id}`);
         GetFacility();
      } catch (error) {
         console.error("Error is dedected at Delete :", error.message)
      }
   }
   //Edit
   const EditFacility = async (id, data) => {
      try {
         await axios.put(`${API}/${id}`, data);
         console.log('successuly updated');

      } catch (error) {
         console.error("Error is dedected at Delete :", error.message)
      }
   }
   ///create old data intp form 
   const updateForm = (item) => {
      setImage(item.image);
      setTitle(item.title);
      setDescription(item.description);
      setEditId(item._id);
   }
   /// submit a form
   const handleSubmit = async (e) => {
      e.preventDefault();
      const data = { title, description, image };
      if (editid) {
         await EditFacility(editid, data);
         setEditId("null");
      } else {
         await createFacility(data)
      }

      GetFacility();
      // Reset form
      setTitle("");
      setDescription("");
      setImage("");

   }

   //// for card 2



   //get

   const getUpdate = async () => {
      try {

         const res = await axios.get(updateAPI);
         setUpdates(res.data);
      } catch (error) {
         console.error("Error is dedected at Delete :" + error.message);
      }

   }


   // post Api

   const postUpdate = async (data) => {
      try {
         await axios.post(updateAPI, data);


      } catch (error) {
         console.error("error defined in postUpdate:", error.message);
      }


   }


   // Edit   
   const EditUpdate = async (data, id) => {
      try {
         await axios.put(`${updateAPI}/${id}`, data);
         console.log('successuly updated');


      } catch (error) {
         console.error("error defined in postUpdate:", error.message);
      }
   }


   //delete 
   const deleteUpdate = async (id) => {
      try {
         await axios.delete(`${updateAPI}/${id}`);
         console.log('successuly delited');
         getUpdate();

      } catch (error) {
         console.error("error defined in deleteUpdate:", error.message);
      }
   }





   // for create old data into form 

   const latastUpdateForm = (item) => {
      setUpdateTitle(item.title);
      setUpdateSubTitle(item.subtitle);
      setUpdateDescription(item.description);
      setUpdateEditId(item._id);

   }

   //  for update submit 
   const updateSubmit = async (e) => {
      e.preventDefault();
      const data = {
         title: updatetitle,
         subtitle: updatesubtitle,
         description: updatedescription,
         type: type
      };

      if (updateEditid) {

         await EditUpdate(data, updateEditid);
         setUpdateEditId("");
      }

      else {

         await postUpdate(data);

      }
      getUpdate();
      setUpdateTitle("");
      setUpdateSubTitle("");
      setUpdateDescription("");
      setType("facility")

   }



   //code for  LeaderShip

   //Get

   const Get_LeaderShip = async () => {
      try {
         const res = await axios.get(leaderAPI);
         setLeaderdata(res.data);

      } catch (error) {
         console.error('Error Detected in Get_LeaderShip' + error.message);
      }
   }

   //Post

   const Post_LeaderShip = async (data) => {
      try {

          await axios.post(leaderAPI, data);

      } catch (error) {
         console.error('Error Detected in Post_LeaderShip' + error.message);
      }

   }

//Edit
   const Edit_LeaderShip = async (data, id) => {
  try {
    const res = await axios.put(`${leaderAPI}/${id}`, data);
    console.log("Successfully updated:", res.data);
    return res.data;
  } catch (error) {
    console.error("Error in Edit_LeaderShip:", error.response?.data || error.message);
  }
};


    const EditLeaderForm = (item) => {
          setInitial(item.initials);
          setName(item.name);
          setRole(item.role);
          setLeaderDescription(item.description);
          setLeaderId(item._id)


   }


   //delete 

   const DeleteLeaderShip = async(id)=>{
      try{
           
         await axios.delete(`${leaderAPI}/${id}`);
         Get_LeaderShip();
          console.log('successuly delited');


      }catch(error){
          console.error('Error Detected in DeleteLeaderShip' + error.message);
      }
   }










   //  for update submit 
   const LeaderSubmit = async (e) => {
      e.preventDefault();
      const data = {
         initials: initial,
         name: name,
         role: role,
         description: leaderdescription 
      };

      if (leaderid) {
                await Edit_LeaderShip(data, leaderid );
                 setLeaderId("")
      }
      else {   
             await Post_LeaderShip(data);           
      }
     Get_LeaderShip();
      setInitial("");
      setName("");
      setRole("");
     setLeaderDescription("");
   }

   return (
      <div className="Admin_container">
         <div className="Admin_nav">
            <div>
               <h3>Admin Dashboard</h3>
               <p>Bright Future School</p>
            </div>
            <div>
               <button>LogOut</button>
            </div>
         </div>
         <div className="grid_home">
            <div className="Facility_container">
               <div className="Form">

                  <h5>Create Your Facility </h5>

                  <form onSubmit={handleSubmit}>
                     <input type="text" placeholder="Image" value={image} onChange={(e) => setImage(e.target.value)} />
                     <input type="text" placeholder="title" value={title} onChange={(e) => setTitle(e.target.value)} />
                     <textarea type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                     <button>{editid ? "Update" : "Add"}</button>

                  </form>

               </div>
               <div className="map_container">
                  <h3>LiST OF FACILITYS</h3>
                  <div className="map_grid">
                     {
                        facilities.map((item) => (
                           <div className="map" key={item._id}>
                              <img src={item.image} size={10} alt={item.title} />
                              <h3>{item.title}</h3>
                              <p>{item.description}</p>
                              <button onClick={() => updateForm(item)} className="btn1">Edit</button>
                              <button onClick={() => DeleteFacility(item._id)} className="btn2">DELETE</button>

                           </div>
                        ))}
                  </div>
               </div>
            </div>


            <div className="update_container">
              
               <div className="update_form">
                  <h5 >Add Your Latest Updates</h5>
                  <form className="new"onSubmit={updateSubmit}>
                     <input type="text" placeholder="Title" value={updatetitle} onChange={(e) => setUpdateTitle(e.target.value)} />
                     <input type="text" placeholder="SubTitle" value={updatesubtitle} onChange={(e) => setUpdateSubTitle(e.target.value)} />
                     <textarea type="text" placeholder="description" value={updatedescription} onChange={(e) => setUpdateDescription(e.target.value)} />
                     <select  value={type} onChange={(e) => setType(e.target.value)}  className="select">
                        <option value="facility">Facility</option>
                        <option value="events">Events</option>
                        <option value="admission">Admission</option>
                        <option value="academic">Academic</option>

                     </select>

                     <button>{updateEditid ? "Update" : "Add"}</button>
                  </form>


               </div>
                <div className="update_grid_container">
                  
                   <h3 className="Updates_text" >LiST OF UPDATE</h3>
                  
               <div className="update_grid">
               


                  {Updates.map((item) => (

                     <div className="updatemap" key={item._id}>
                        <h4>{item.title}</h4>
                        <h3>{item.subtitle}</h3>
                        <p>{item.description}</p>
                        <button className="btn1" onClick={() => latastUpdateForm(item)}>Edit</button>
                        <button className="btn2" onClick={() => deleteUpdate(item._id)}>Delete</button>
                     </div>


                  ))}

               </div>
               </div>
              
            </div>


         </div>

         <div className="Leadership_Container">
            <div className="leadership_form">
               <h3 >Add your Faculties</h3>
               <form className="inside_form" onSubmit={LeaderSubmit}>
                  <input type="text" placeholder="Initial" value={initial} onChange={(e) => setInitial(e.target.value)} />
                  <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                  <input type="text" placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
                  <textarea type="text" placeholder="Description" value={leaderdescription} onChange={(e) => setLeaderDescription(e.target.value)} />
                  <button>{leaderid ? "Update" : "Add"}</button>

               </form>


            </div>

            
            <div className="Leader_Grid"  >
               {
                  leaderdata.map((item) => (
                     <div className="leader_map" key={item._id}>
                        <h1>{item.initials}</h1>
                        <h3>{item.name}</h3>
                        <p> {item.role}</p>
                        <p>{item.description}</p>
                        <button className="btn1" onClick={() => EditLeaderForm(item)}>Edit</button>
                        <button className="btn2" onClick={() => DeleteLeaderShip(item._id)}>Delete</button>
                     </div>

                  ))

               }

            </div>

         </div>


      </div>

   );

}
export default Admin;
