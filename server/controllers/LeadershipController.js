

const LeaderShip = require('../models/Leadership');


//Post Logic 

const Create_LeaderShip = async(req,res)=>{
      try{


      const newdata  = new LeaderShip(req.body);
        await newdata.save();
        res.status(201).json(newdata);
          

      }catch(error ){
          res.status(403).json({message: error.message })
      }


}

//Get logic

const  Get_LeaderShip = async(req,res)=>{
      
    try{

      const newdata  =  await LeaderShip.find();
       res.status(200).json(newdata)

    }catch(error){
          res.status(500).json({message: error.message })
    }
       
}

//Put Logic

//  const putlogic = async(req,res)=>{
//         console.log("PUT API called");
//         console.log(req.params.id);
//           console.log(req.body);

//           try{

//          const updatedata  = await LeaderShip.findByIdAndUpdate(req.params.id,req.body,{ new: true, runValidators: true });
//          res.status(200).json(updatedata);


//           }catch(error){
//                res.status(500).json({message: error.message })
//           }

//  }

// PUT: update leadership by ID
const Put_LeaderShip = async (req, res) => {
  console.log('PUT route hit!', req.params.id, req.body); // <-- debug log

  try {
    const updatedData = await LeaderShip.findByIdAndUpdate(
      req.params.id,       // ID from URL
      req.body,            // new data from request body
      { new: true, runValidators: true } // return updated doc
    );

    if (!updatedData) {
      return res.status(404).json({ message: 'Leadership not found' });
    }

    res.status(200).json(updatedData);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



//delete


const Delete_LeaderShip = async (req, res) => {
    console.log('DELETE route hit!', req.params.id); // debug log

    try {
        const deleted = await LeaderShip.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: 'Leadership not found' });
        }

        res.status(200).json({ message: 'Deleted successfully' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




module.exports = {
    Create_LeaderShip,
    Get_LeaderShip,
     Put_LeaderShip,
     Delete_LeaderShip
}
