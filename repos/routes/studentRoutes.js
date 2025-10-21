const express = require('express');
const router = express.Router();
const Student = require ('../models/student');

// get all students(fetch all)
router.get("/",  async (req,res) => {
  try {
    const students = await Student.find();
    res.json(students)
  } catch (error) {
    res.status(500).json({message:error.message})
  }
});

//create a new student
router.post("/",  async (req,res) => {
  const { name, age, email} = req.body;
  try {
    const student = new student({ name, age, email});
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({message:error.message})
  }
});

// update a student by id
router.put("/:id", async (req,res) =>{
  try {
    const student = await student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new : true}
    );
    res.json(student);
  } catch (error) {
    res.status(400).json({message: error.message});
  }
});

// delete student by id
router.delete("/:id", async (req,res) => {
  try {
    await student.findByIdAndDelete(
      req.params.id,
    );
      res.json({message:"Student Deleted, Bye"});
  } catch (error) {
    res.json(500).json({message: error.message});
  }
});


module.exports = router;