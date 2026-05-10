const express = require("express");

const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

const studentSchema = new mongoose.Schema({

    name: String,

    age: Number,

    course: String

});

const Student = mongoose.model("Student", studentSchema);

app.get("/", (req, res) => {
    res.send("CRUD API Running");
});

app.post("/students", async (req, res) => {

    const student = new Student(req.body);

    await student.save();

    res.json({
        message: "Student Added",
        data: student
    });

});

app.get("/students", async (req, res) => {

    const students = await Student.find();

    res.json(students);

});

app.put("/students/:id", async (req, res) => {

    const updatedStudent =
    await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json({
        message: "Student Updated",
        data: updatedStudent
    });

});

app.delete("/students/:id", async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.json({
        message: "Student Deleted"
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});