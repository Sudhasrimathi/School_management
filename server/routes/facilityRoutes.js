const express = require('express');
const router = express.Router();

const {CreateFacility,GetFacility,DeleteFacility,Edit_Facility} = require('../controllers/facilityController.js');


router.post('/',CreateFacility);
router.get('/',GetFacility);
router.delete('/:id',DeleteFacility);
router.put('/:id',Edit_Facility);



module.exports = router;