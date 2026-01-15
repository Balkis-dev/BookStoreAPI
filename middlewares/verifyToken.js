
const jwt = require('jsonwebtoken');

function verifyToken (req,res,next) {
     const authToken = req.headers.authorization
     if (authToken) {
        const token = authToken.split(" ")[1]; 
         try {
            const payloadAuth = jwt.verify(token , process.env.JWT_SECRET)
            req.payloadAuth = payloadAuth;
            console.log(payloadAuth.id );
               console.log(payloadAuth.isAdmin);
             next();
         } catch (error) {
            return res.status(401).json({message:"invalid token , access denied"})
         }

     } else {
        return res.status(401).json({message:"no token provided , access denied"})
     }

}

function verifyTokenAuthOnlyUserHimSelfOrAdmin(req,res,next) { 
     verifyToken(req,res, ()=> {
         if (req.payloadAuth.id === req.params.id ||req.payloadAuth.isAdmin ) {
             next();
         } else {
            return res.status(403).json({message: "you are not allowed , only admin or user him self"})
         }
      } )
    };

    function verifyTokenAndAdmin(req,res,next) {
        verifyToken(req,res,()=> {
            if (req.payloadAuth.isAdmin) {
                next();
            } else {
                return res.status(403).json({message:"access denied , only  admin"})
            }
         })
    }
module.exports = { 
    verifyToken ,
     verifyTokenAuthOnlyUserHimSelfOrAdmin,
     verifyTokenAndAdmin
    
}