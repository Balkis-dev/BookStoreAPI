const {Book } =require('./modules/Books');
const {books , authors} = require('./data');
const { Author} = require('./modules/Authors')
const connectionToDb = require('./config/ConnectionToDB');
require('dotenv').config();

// connection to DB
connectionToDb();
//import books
const importBook = async()=> {
    try {
        console.log(books);
        await Book.insertMany(books)
        console.log("Books are imported successfully")
        } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

//delete books
const removeBook = async()=> {
    try {
        await Book.deleteMany();
        const authors = await Author.find();
console.log("AUTHORS IN DB:", authors.map(a => a._id));
        console.log("Books are deleted successfully")
         } catch (error) {
        console.log(error);
        process.exit(1);
    }
}
//import authors
const importAuthors = async()=> {
    try {
        await Author.insertMany(authors)
        console.log("Authors are imported successfully")
        } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

if(process.argv[2] === "-import"){
    importBook();
}else if(process.argv[2] === "-remove"){
    removeBook();
}else if (process.argv[2] === "-import-authors" ){
    importAuthors();
}
//import authors
// const importAuthors = async()=> {
//     try {
//         console.log(authors);
//         await Author.insertMany(authors)
//         console.log("Authors are imported successfully")
//         } catch (error) {
//         console.log(error);
//         process.exit(1);
//     }
// }

const removeAuthors = async()=> {
    try {
       
        await Book.insertMany(authors)
        console.log("Authors are removed successfully")
        } catch (error) {
        console.log(error);
        process.exit(1);
    }
}