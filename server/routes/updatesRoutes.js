const express = require('express');

const  router = express.Router();
const {createUpdate,getUpdate,deleteUpdate,editUpdate} = require('../controllers/updatesController.js');

router.post('/',createUpdate);
router.get('/',getUpdate);
router.delete('/:id',deleteUpdate);
router.put('/:id',editUpdate);



module.exports=router;



