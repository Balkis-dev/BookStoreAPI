const express = require('express');
const router = express.Router()
const {createBook} = require('../controllers/bookController');
const { getAllBook } = require('../controllers/bookController');
const { deleteOneBook } = require('../controllers/bookController');
const { getOneBook } = require('../controllers/bookController');
const { updateOneBookCtrl } = require('../controllers/bookController');

router.post('/',createBook);
router.get('/',getAllBook);
router.delete('/:id' , deleteOneBook);
router.get('/:id' , getOneBook)
router.put('/:id' , updateOneBookCtrl);


module.exports = router;