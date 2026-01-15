const asyncHandler = require('express-async-handler');
const {User , validationLoginSchema, validationRegisterSchema } = require('../modules/Users');
const bcrypt = require('bcrypt');



module.exports.registerUser = asyncHandler(async(req,res)=>{ 
     try {
        const {error } = validationRegisterSchema(req.body)
        if(error) {
          return res.status(400).json({message:error.details[0].message})
        }
    const userExist = await  User.findOne({ email: req.body.email })
    if(userExist) {
      return  res.status(400).json({ message:'user is already exist' }) 
    }  
    
     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash( req.body.password, salt)

      const user = new User({
          username:req.body.username,
          email:req.body.email,
          password:hashedPassword ,
        });
           
  const result =  await user.save();
  const { password, ...other} = user._doc;
  const token = null;
    res.status(201).json({
        message:"user created successfully",
         user , token
        })
    } catch (error) {
        res.status(500).json({message:"something went wrong" },error );
        console.log(error)
    } 
 });

// login
module.exports.loginUser = async(req,res)=>{
    // 1- validation
       
    const { error} = validationLoginSchema(req.body);
    if(error) { 
      return res.status(400).json({message : error.details[0].message})
    } 

   const user =  await User.findOne({email : req.body.email});
 //2 check if the user exist
   if(!user){
     return  res.status(400).json({message:"invalid email or password  "});
   }
  //3.compare Password
  const isPasswordMatch = await bcrypt.compare(req.body.password , user.password)
    if(!isPasswordMatch){
        return res.status(400).json({message:"invalid email or password ! "})
    }
  //4- verify token
  // const token = generateToken(user._id ,user.isAdmin);
  const token = user.generateToken();
  console.log(token);
  
    try {
   res.status(200).json({message:"login successfully" ,token,userId:user._id , isAdmin:user.isAdmin} )
  
    } catch (error) {
        res.status(400).json({message: "no token provided"} , error);
        console.log(error);
    }

}

