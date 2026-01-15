
const joi = require('joi')
const mongoose = require('mongoose');

const AuthorSchema = new mongoose.Schema({
   firstName : {type:String,min:3 ,max : 100 ,required:true},
   lastName : {type:String,min:3 ,max : 100 ,required:true},
   nationality : {type:String,min:3 ,max : 100 ,required:true},
   book:{type:mongoose.Schema.Types.ObjectId , ref : "Book"}
  } , {timestamps : true});


  const Author = mongoose.model('Author' , AuthorSchema );

   // validation
   function validateRegisterAuthor(data){ 
    const AuthorSchema = joi.object({
        firstName : joi.string().trim().min(3).max(100),
        lastName: joi.string().trim().min(3).max(100) ,
        nationality:joi.string().trim().min(3).max(100),
        book: joi.string() })
    return AuthorSchema.validate(data)
   }

  module.exports= { 
    Author  ,
    validateRegisterAuthor
  }