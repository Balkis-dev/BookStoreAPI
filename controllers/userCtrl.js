const asyncHandler = require('express-async-handler');
const {User} = require('../modules/Users');
const bcrypt = require('bcrypt');

//get all
module.exports.getAllUsersCtrl = asyncHandler(async(req,res) => {
   const users = await User.find()
   res.status(200).json(users)
});

//get one
module.exports.getOneUserCtrl = asyncHandler(async(req,res) => {
     const user = await User.findById(req.params.id)
     res.status(200).json(user)
})

//update user
module.exports.updateUserCtrl = asyncHandler(async(req,res) => {
    
    const user = await User.findByIdAndUpdate( req.params.id)
    if (!user) {
        return res.status(400).json({message:"user is not exist"})
    } else {
       if(req.body.password){ 
            
            const salt = await bcrypt.genSalt(10);
             password = await bcrypt.hash(req.body.password, salt);
             }
        if(req.body.username) {
           user.username = req.body.username
        }     
        const updatedUser = await user.save();
        res.status(200).json({message : "user updated successfully" , user: updatedUser })
    }
 })

//delate user 
module.exports.delateUserCtrl = (async(req,res) => {
    const user = await User.findByIdAndDelete(req.params.id)
    if (!user) {
        return res.status(400).json({message:"user is not exist"})
    } else {
        res.status(200).json({message: "user deleted successfully ! "})
    }
 })
