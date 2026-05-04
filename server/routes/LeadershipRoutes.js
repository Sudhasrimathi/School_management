const express = require('express');
const router = express.Router();
const {Create_LeaderShip,Get_LeaderShip,Put_LeaderShip,Delete_LeaderShip} = require('../controllers/LeadershipController.js')


router.post('/',Create_LeaderShip);
router.get('/',Get_LeaderShip);
router.put('/:id', Put_LeaderShip);
router.delete('/:id', Delete_LeaderShip);




module.exports = router;