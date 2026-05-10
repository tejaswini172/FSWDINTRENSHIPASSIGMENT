const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());

app.get("/message", (req, res) => {

    res.json({
        message: "Hello from Backend API"
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});