const express = require("express");

const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/userDB")
.then(() => {
    console.log("MongoDB Connected");
});

const userSchema = new mongoose.Schema({

    username: String,

    password: String

});

const User = mongoose.model("User", userSchema);

app.post("/signup", async (req, res) => {

    const hashedPassword =
    await bcrypt.hash(req.body.password, 10);

    const user = new User({

        username: req.body.username,

        password: hashedPassword

    });

    await user.save();

    res.json({
        message: "User Registered"
    });

});

app.post("/login", async (req, res) => {

    const user =
    await User.findOne({
        username: req.body.username
    });

    if(!user){

        return res.status(404).json({
            message: "User Not Found"
        });

    }

    const validPassword =
    await bcrypt.compare(
        req.body.password,
        user.password
    );

    if(!validPassword){

        return res.status(401).json({
            message: "Invalid Password"
        });

    }

    const token = jwt.sign(
        { id: user._id },
        "secretkey"
    );

    res.json({
        message: "Login Successful",
        token: token
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});