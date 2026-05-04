const update = require('../models/Updates.js');

///post
const createUpdate = async(req,res)=>{

    try{
         
        const newupdate = new update(req.body);
        await newupdate.save();
        res.status(201).json(newupdate)


    }catch(error){
        res.status(500).json({message: error.message});
        console.log(error.message);

    }
}

//get


const getUpdate = async(req, res)=>{
  
    try{
          const newdata = await update.find();
          res.status(200).json(newdata);
          
    }catch(error){
      res.status(500).json({message: error.message});

    }
}
//delete 
const deleteUpdate = async(req,res)=>{
  
    try{
         
        await update.findByIdAndDelete(req.params.id) ;
        res.status(200).json({message: "deleted"});

          
    }catch(error){
      res.status(500).json({message: error.message});

    }
}

//edit


const editUpdate = async(req,res)=>{
     try{

     const edited = await update.findByIdAndUpdate(req.params.id,req.body,{returnDocument: 'after',runValidators: true});
    res.status(200).json(edited);

     } catch(error){
       res.status(500).json({message: error.message});
     }

}


module.exports ={createUpdate,getUpdate,deleteUpdate,editUpdate};