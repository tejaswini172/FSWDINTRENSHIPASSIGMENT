const express = require("express");

const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const users = [

    {
        id: 1,
        username: "admin",
        role: "admin"
    },

    {
        id: 2,
        username: "user",
        role: "user"
    }

];

app.post("/login", (req, res) => {

    const username = req.body.username;

    const user = users.find(
        u => u.username === username
    );

    if(!user){

        return res.status(404).json({
            message: "User Not Found"
        });

    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        "secretkey"
    );

    res.json({
        message: "Login Successful",
        token: token
    });

});

function verifyToken(req, res, next){

    const header = req.headers.authorization;

    if(!header){

        return res.status(401).json({
            message: "Access Denied"
        });

    }

    const token = header.split(" ")[1];

    try{

        const verified =
        jwt.verify(token, "secretkey");

        req.user = verified;

        next();

    }
    catch{

        res.status(400).json({
            message: "Invalid Token"
        });

    }

}

function adminOnly(req, res, next){

    if(req.user.role !== "admin"){

        return res.status(403).json({
            message: "Admin Access Only"
        });

    }

    next();

}

app.get(
    "/admin",
    verifyToken,
    adminOnly,
    (req, res) => {

        res.json({
            message: "Welcome Admin"
        });

    }
);

app.get(
    "/user",
    verifyToken,
    (req, res) => {

        res.json({
            message: "Welcome User"
        });

    }
);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});