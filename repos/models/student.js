const mongoose = require('mongoose');

// define schema
const studentSchema = new mongoose.Schema({
  name:{ type: String, required: true},
  age:{ type: Number, required: true},
  email:{ type: String, unique: true, required: true},
},{timestamps: true});

// create the model
const Student = mongoose.model("student",studentSchema)

module.exports = Student;