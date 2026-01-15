const express = require('express');
const router = express.Router() ;
const { uploadImageCtrl } = require('../controllers/uploadController');
const upload = require('../controllers/uploadController');

router.post('/',upload.single('image'),uploadImageCtrl)

module.exports = router;