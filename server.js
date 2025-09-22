const express = require('express')
const mongoose = require("mongoose")
const cors = require ("cors")
const app = express()
require('dotenv').config()


app.use(express.json());
app.use(cors())

mongoose.connect(process.env.MONGODB);

const studentschema = new mongoose.Schema({
name: String ,
email: String
    
})
const Student = mongoose.model("student", studentschema)


app.post("/students", async (req,res)=>{
    const student = new Student (req.body);
    await student.save();
    res.json(student);
});


app.get("/students", async (req,res)=>{
    const student = await Student.find();
    res.json(student);
});


app.put("/students/:id", async (req,res)=>{
    const student = await Student.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(student);
});


app.delete("/students/:id", async (req,res)=>{
    const student = await Student.findByIdAndDelete(req.params.id);
    res.json({message: "student"});
});







app.listen(process.env.PORT,()=>console.log('the server is running'))