const express = require('express');
const router = express.Router();
const { getAllUsersCtrl, getOneUserCtrl, updateUserCtrl, delateUserCtrl } = require('../controllers/userCtrl');
const {  verifyTokenAndAdmin, verifyTokenAuthOnlyUserHimSelfOrAdmin } = require('../middlewares/verifyToken');


router.get('/', verifyTokenAndAdmin,getAllUsersCtrl);
router.get('/:id',verifyTokenAuthOnlyUserHimSelfOrAdmin, getOneUserCtrl)
router.put('/:id',verifyTokenAuthOnlyUserHimSelfOrAdmin, updateUserCtrl)
router.delete('/:id',verifyTokenAuthOnlyUserHimSelfOrAdmin, delateUserCtrl)
module.exports = router;