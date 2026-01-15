const express = require('express');
const mongoose = require('mongoose');

const connectionToDb = async(req,res)=> {
 try {
    mongoose.connect(process.env.MONGO_CLOUD_URL)
    console.log('MongoDB connected successfully');
 } catch (error) {
     console.error('MongoDB connection failed');
    console.log(error)
    
 }
}
module.exports = connectionToDb;