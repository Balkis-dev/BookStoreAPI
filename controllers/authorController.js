const asyncHandler = require("express-async-handler");
const {Author, validateRegisterAuthor} = require('../modules/Authors');

//create
module.exports.createNewAuthorCtrl = asyncHandler(async(req,res) => {
     
     const {error} = validateRegisterAuthor(req.body)
     if(error) {
        return res.status(400).json({message : error.details[0].message})
     }
    const isAuthorExist = await Author.findOne({firstName :req.body.firstName});
    if (isAuthorExist) {
        return res.status(404).json({message:"author is already exists"})
    } else {
        const author = new Author({ 
            ...req.body
        });
        await author.save();
        res.status(201).json({message:"author created successfully" ,author})
    }
 });

 //get all author
 module.exports.getAllAuthorsCtrl = asyncHandler(async(req,res) => {
    const{pagNumber} = req.query;
    const authorPag = 2 ;   
    const author = await Author.find()
                                    .skip((pagNumber - 1)*authorPag)
                                    .limit(2)
                                   .populate();
        res.status(200).json({author})
  }) 
  //get one 
  module.exports.getOneAuthorCtrl = asyncHandler(async(req,res)=> {
      try {
        const book = await Author.findById(req.params.id);
        res.status(200).json({book});
      } catch (error) {
        return res.status(403).json({message :"book not found", error})
      }
   });

   //delete one author
   module.exports.updateOneAuthorCtrl = asyncHandler(async(req,res) => { 
    const isAuthorExist = await Author.findByIdAndUpdate(req.params.id ,
        { $set: {...req.body} }, 
        {new:true}) 
        if(isAuthorExist){
            return res.status(201).json({message: "author updated successfully", author:isAuthorExist})
        } else{ return res.status(403).json({message:"author not found"})}   
   });

   // delete 
   module.exports.deleteAuthorCtrl = asyncHandler(async(req,res) => { 
      const author = await Author.findByIdAndDelete(req.params.id)
       if(author) { 
        res.status(200).json({message:"author deleted successfully"})
       }else { return res.status(403).json({message:"author not found"}) }
   });