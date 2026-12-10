const express = require('express');
const { model } = require('mongoose');
const notemodel=require("./models/note.model")

const app=express()
app.use(express.json())

app.post("/notes",async(req,res)=>{
    const data=req.body
    await notemodel.create({
        title: data.title,
        description: data.description
    })
    res.status(201).json({
        message: "note created successfully" 
    })
})

app.get("/notes",async(req,res)=>{
    // const notes=await notemodel.findone({
    //    title: "test_title"
    // })

   // const notes=await notemodel.find({
    //    title: "test_title"
    // })
    const notes=await notemodel.find() //[]
    res.status(200).json({
        message: "notes fetched successfully",
        notes: notes
    })
});

app.delete("/notes/:id",async(req,res)=>{
    const id=req.params.id
    await notemodel.findOneAndDelete({
        _id: id  //_id from compass db
    })
    res.status(200).json({
        message: "note deleted successfully "
    })
})

app.patch("/notes/:id",async(req,res)=>{
    const id=req.params.id
    const description= req.body.description //new
    await notemodel.findOneAndUpdate({_id: id},{description: description})
    res.status(200).json({
        message: "note updated successfully "
    })
})

module.exports = app

