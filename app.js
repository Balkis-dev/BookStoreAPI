const express =require('express');
require('dotenv').config()
const connectionToDb = require('./config/ConnectionToDB')
const authRouter = require('./routers/authRouter');
const  userRouter  = require('./routers/userRouter');
const bookRouter = require('./routers/bookRouter');
const authorRouter = require('./routers/authorRouter');
const uploadRouter = require('./routers/uploadRouter')
const passwordRouter = require('./routers/passwordRouter');
const { errorHandler, noFound } = require('./middlewares/errorHandler');
const path = require('path');
const app = express();
const helmet = require('helmet');
const cors = require('cors');


app.use(express.json());
app.use(express.urlencoded({extended :false}));

//helmet&cors policy
 app.use(helmet())
app.use(cors());

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname ,'images')));
connectionToDb();

app.use('/api/auth', authRouter)
app.use('/api/users',userRouter )
app.use('/api/books',bookRouter)
app.use('/api/authors',authorRouter)
app.use('/api/upload',uploadRouter)
app.use('/password',passwordRouter)

app.use(noFound);
app.use(errorHandler);

app.listen(process.env.PORT , (req,res)=>{
console.log("hi server is running in port  ")

})


module.exports = app;