const asyncHandler = require('express-async-handler');
const { User, validationPasswordUser} = require('../modules/Users');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// reset password
const SibApiV3Sdk = require('sib-api-v3-sdk');

const client = SibApiV3Sdk.ApiClient.instance;
client.authentications['api-key'].apiKey = process.env.BREVO_API_KEY;

const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

//get email 
module.exports.getForgetPasswordView = asyncHandler(async(req,res) => { 
     res.render('forgot-password-view')
});

//post for sending email
module.exports.sendForgotPasswordLinkView = asyncHandler(async(req,res) => { 
     console.log(req.body.email)
     const user = await User.findOne({email: req.body.email})
   if(!user){
     return res.status(404).json({message : "user not found"})
   };
   const secret = process.env.JWT_SECRET + user.password;
   const token = jwt.sign({email:user.email , id:user.id} , secret,
      { expiresIn:'10m'}
     );
   const link = `http://localhost:3000/password/reset-password/${user._id}/${token}`;
   
   //  send email to user
  await tranEmailApi.sendTransacEmail({
  sender: {
    email: process.env.BREVO_SENDER_EMAIL,
    name: "Support"
  },
  to: [
    { email: user.email }
  ],
  subject: "Reset Password",
  htmlContent: `
    <div>
      <h4>Click the link below to reset your password</h4>
      <p><a href="${link}">${link}</a></p>
    </div>
  `
});

   return res.render("link-send-view");

  }); 


//Get reset password link
module.exports.getResetPasswordView = asyncHandler(async(req,res) => { 
     const user = await User.findById(req.params.userId);
   if(!user){
     return res.status(404).json({message : "user not found"})
   };

      const secret = process.env.JWT_SECRET + user.password;
  // verify token
    try {
      jwt.verify(req.params.token , secret)
   return res.render('reset-password-view', {email: user.email})
    } catch (error) {
      console.log(error)
      res.json({message : "Error"});
    }

});


// reset password the password
module.exports.getThePasswordView = asyncHandler(async(req,res) => { 
    // validation  
    const { error} = validationPasswordUser(req.body);
    if(error) { 
      return res.status(400).json({message : error.details[0].message})
    } 
     const user = await User.findById(req.params.userId);
   if(!user){
     return res.status(404).json({message : "user not found"})
   };

      const secret = process.env.JWT_SECRET + user.password;
  // verify token
    try {
      jwt.verify(req.params.token , secret)
      const salt = await bcrypt.genSalt(10);
      req.body.password = await bcrypt.hash(req.body.password , salt);

      user.password = req.body.password;

      await user.save()
   return res.render('success-password-view');
    } catch (error) {
      console.log(error)
      res.json({message : "Error"});
    }

});


