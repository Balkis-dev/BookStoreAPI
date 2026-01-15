const multer = require('multer')
const asyncHandler = require('express-async-handler');
const path = require('path');

const storage = multer.diskStorage({
    destination : function(req,file,cb) {
        cb(null ,path.join(__dirname,"../images"));
    },
    filename : function(req,file,cb){
         const uniqueName = Date.now() + " -" + file.originalname.replace(/:/g , /-/)
        cb(null, uniqueName);
    }
 });
 const upload =  multer({storage})
 module.exports = upload ;

module.exports.uploadImageCtrl = (req,res) => { 
    res.status(200).json({message: "image uploaded successfully"})
 }