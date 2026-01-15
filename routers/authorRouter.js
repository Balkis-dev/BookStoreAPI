const express = require('express');
const router = express.Router();

const { createNewAuthorCtrl, getAllAuthorsCtrl, getOneAuthor, getOneAuthorCtrl, updateOneAuthorCtrl, deleteAuthorCtrl } = require('../controllers/authorController');

 router.post('/',createNewAuthorCtrl);
 router.get('/' , getAllAuthorsCtrl);
 router.get('/:id' , getOneAuthorCtrl);
 router.put('/:id' , updateOneAuthorCtrl)
 router.delete('/:id' ,deleteAuthorCtrl)


module.exports = router ;