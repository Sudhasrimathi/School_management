const Facility  = require('../models/Facility.js');


// craete 


const CreateFacility  = async(req,res)=>{


       
   try{

    const facility  = new Facility(req.body);
    await facility.save();
    res.status(201).json(facility);


   }catch(error){
     res.status(500).json({message: error.message});
   }

}

//get

const GetFacility = async(req,res) =>{
      try{

       const  Facilities = await Facility.find();
       res.status(200).json(Facilities);


      }catch(error){
          res.status(500).json({message: error.message})  
      }
}

//delete
const DeleteFacility = async(req,res)=>{
    try{
        
           await Facility.findByIdAndDelete(req.params.id) ;
           res.status(200).json({message: "deleted"});


    }catch(error){
         res.status(500).json({message: error.message})
    }
  

}

//Edit

const Edit_Facility = async(req,res)=>{
   
    try{
      const updated =  await Facility.findByIdAndUpdate(req.params.id,req.body,{returnDocument: 'after',runValidators: true});
   
      res.status(200).json(updated)
      
    }catch(error){
      res.status(500).json({message: error.message});
    }
   

}



module.exports = {
   CreateFacility,
   GetFacility,
  DeleteFacility,
  Edit_Facility
  
};