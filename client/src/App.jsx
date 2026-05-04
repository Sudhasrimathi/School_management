

import React from "react"
import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx";
import Awards from "./components/Awards.jsx"
import Admin from "./components/Admin.jsx"
import HomeFacility from "./HomeFacility.jsx";
import Community from "./components/Community.jsx";
import Update from "./components/Update.jsx";
import Facilities from "./facilities.jsx";
import Admission from "./Admission.jsx";
import Event from "./components/Event.jsx";
import Academic from "./Academic.jsx";
import Footer from "./components/Footer.jsx";
import Contact from "./components/Contact.jsx";
import AboutHero from "./components/AboutHero.jsx";
import History from "./components/History.jsx";
import LeaderShip from "./components/Leadership.jsx";
import Mission from "./components/Mission.jsx";


function App() {
  

  return (
    <BrowserRouter>
        <Navbar />
       <Routes>
          <Route path="/" element={
            <>
             <Hero />
              <Awards />
               <HomeFacility />
               <Community />
               <Update/>
               <Footer/>
            </>
          }></Route>
          <Route path="/about" element={
             <>
               <AboutHero />
               <History />
               <Mission />
               <LeaderShip />
               <Footer/>

               
             </>

          }></Route>
          <Route path="/admin" element={<Admin />}></Route>
          <Route path="/facilities" element={<Facilities />}></Route>
          <Route path="/admissions" element={<Admission />}></Route>
          <Route path="/events" element={<Event />}></Route>
          <Route path="/academics" element={<Academic />}></Route>
          <Route path="/contact" element={<Contact />}></Route>

       </Routes>
    </BrowserRouter>

   
  )
}

export default App
