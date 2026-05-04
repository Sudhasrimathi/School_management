const mongoose =  require('mongoose');

const LeaderShip_Schema = mongoose.Schema(
    {
        initials:{
            type:String,
            required: true

        },
         name:{
            type:String,
            required: true

        },
         role:{
            type:String,
            required: true

        },
          description:{
            type:String,
            required: true

        }



    }


);


module.exports = mongoose.model("LeaderShip",LeaderShip_Schema);