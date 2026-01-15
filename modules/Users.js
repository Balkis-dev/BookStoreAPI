const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const joi = require('joi');
const passwordComplexity = require('joi-password-complexity');


const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
     email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default : false }
  },
  { timestamps: true } 
);

// generate token
userSchema.methods.generateToken = function () {
  return jwt.sign({id:this ._id, isAdmin:this.isAdmin} , process.env.JWT_SECRET)
};

// validation 
function validationRegisterSchema(data){
  const userSchema = joi.object({ 
    username: joi.string().trim().min(3).max(200).required(),
    email: joi.string().trim().min(3).max(200).required(),
    password:passwordComplexity().required() ,
  })
  return userSchema.validate(data);
  } ;

// validation log in user
function validationLoginSchema(data){
  const userSchema = joi.object({ 
    email: joi.string().trim().min(3).max(200).required(),
    password: passwordComplexity().required() ,
  })
  return userSchema.validate(data);
  } ;

  
// validation Change password
function validationPasswordUser(data){
  const userSchema = joi.object({ 
    password: passwordComplexity().required(),
   });
  return userSchema.validate(data);
  } ;

const User = mongoose.model('User', userSchema);
module.exports = { 
  User ,
  validationRegisterSchema,
  validationLoginSchema,
  validationPasswordUser

}
