const mongoose = require("mongoose")

async function connectDB(){

    await mongoose.connect("mongodb+srv://Backend_vide:2XIVVDkoN85S1qmz@cluster0.iinvb4v.mongodb.net/anuj")

    console.log("Connected to db")
}


module.exports = connectDB

