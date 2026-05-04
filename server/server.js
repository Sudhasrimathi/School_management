const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db.js')

const app = express();

dotenv.config()
connectDB();

app.use(cors());
app.use(express.json());


// //test 

// app.get('/test' ,(req,res)=>{
//      res.json({message:"API working successfully"});
// });

// //test post 

// app.post('/data',(req,res)=>{
//    const data = req.body;
//    res.json({message: "data recived ",
//             data : data
//    })
// });




app.use('/api/facilities', require('./routes/facilityRoutes.js'));
app.use('/api/updates', require('./routes/updatesRoutes.js'));
app.use('/api/leadership',require('./routes/LeadershipRoutes.js'))




const PORT = process.env.PORT || 5000 

app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`)
});

