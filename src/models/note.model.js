const mongoose=require('mongoose')

const noteschema=new mongoose.Schema({
    title: String,
    description: String,
    // age: Number,
    // dob: Date,
})

const nodemodel=mongoose.model("note",noteschema)
module.exports=nodemodel