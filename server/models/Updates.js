const mongoose = require('mongoose');

const  updateSchema = mongoose.Schema({

      title:{
        type: String,
        required: true
        
      },
      subtitle:{
        type: String,
        required: true
      },
      description:{
        type: String,
        required: true
      },
      type:{
        type: String,
        required:true
      }

})

module.exports =mongoose.model( "update",updateSchema);