const express = require("express");

const app = express();

app.use(express.json());

let tasks = [
    { id: 1, task: "Learn Node.js" },
    { id: 2, task: "Build API" }
];

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/tasks", (req, res) => {

    const newTask = {
        id: tasks.length + 1,
        task: req.body.task
    };

    tasks.push(newTask);

    res.json({
        message: "Task Added",
        data: newTask
    });

});

app.put("/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id === id);

    if(task){
        task.task = req.body.task;

        res.json({
            message: "Task Updated",
            data: task
        });
    }
    else{
        res.status(404).json({
            message: "Task Not Found"
        });
    }

});

app.delete("/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    tasks = tasks.filter(t => t.id !== id);

    res.json({
        message: "Task Deleted"
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});