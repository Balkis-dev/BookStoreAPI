const mongoose = require('mongoose');
const joi =  require('joi');
const{ Author} = require('./Authors');

const BookSchema = new mongoose.Schema({ 
    title:{type:String , min:5 , max:200 ,required :true},
     author:{type : mongoose.Schema.Types.ObjectId,ref:"Author" , required : true},
    description:{type:String , min:5 , max:200 ,required :true},
    cover:{type:String , min:5 , max:200 ,required :true},
    price:{type:Number , min:5 , max:200 ,required :true},
} , {timestamp :true});

const Book = mongoose.model("Book" , BookSchema)
function validationBook(data){
    const bookSchema = joi.object({
      title:joi.string().trim().min(5).max(200).required(),   
        author:joi.string().required(),    
        description:joi.string().trim().min(5).max(200).required(),    
        cover:joi.string().trim().min(5).max(200).required(),    
       price:joi.number().min(5).max(200).required(),    

 });
 return bookSchema.validate(data)
}

module.exports = { Book , validationBook}
