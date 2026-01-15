

const {Book, validationBook} = require('../modules/Books');
const { User } = require('../modules/Users');
const asyncHandler = require("express-async-handler");


module.exports.createBook = async(req,res)=> {
     const { error} =  validationBook(req.body)
         if(error){
            return res.status(400).json({error:error.details[0].message})
         }
     try {
        const isExistingBook = await Book.findOne({title : req.body.title});
        if(isExistingBook) {
          return res.status(409).json({message:"book already exist"})}
           else { 
              const book = new Book({
                title:req.body.title,
                description:req.body.description,
                 author:req.body.author,
                cover:req.body.cover,
                price:req.body.price
           })
            book.save();
            res.status(201).json({message:"book created successfully" , book})
        }
     } catch (error) {
        return res.status(500).json({message : "something went wrong !",error:error.message }   )
        console.log(error.message)
     }
}

// Get all books
module.exports.getAllBook = async(req,res) => {
   const {minPrice , maxPrice} = req.query;
    let books; 
    if(minPrice && maxPrice) { 
       books = await Book.find({price: {$gte: minPrice , $lte:maxPrice}})
    .populate("author")
    } else { 
      books = await Book.find({price: {$in:[10,8]}})
    .populate("author")
    }
 return   res.status(200).json({books})
} 

//delate
module.exports.deleteOneBook = async(req,res) => {
     try {
       const book = await Book.findByIdAndDelete(req.params.id)
          if(book){ 
            res.status(200).json({message:"book deleted successfully"})
        } else{
            return res.status(404).json({message:"book not found !"})
         } 
        }
      catch (error) {
        return res.status(500).json({message:"somethong went wrong" , error:error.message})
        console.log(error.message)
     }
 }

 // get one
 module.exports.getOneBook = asyncHandler(async(req,res)=> {
     const book = await Book.findById(req.params.id).populate("author")
       if(book) { res.status(200).json({book})}
       else{ return res.status(404).json({message:"book not found"})}
  })
  //update 
  module.exports.updateOneBookCtrl = asyncHandler(async(req,res)=>  { 
     const book = await Book.findByIdAndUpdate(req.params.id ,  
        {$set: req.body},
        {new :true}
       )
     if(book){
         book.save();
         res.status(200).json({message:"Book updated successfully" , book})
     }else{
        return res.status(404).json({message:"Book not found"})
     }
  })