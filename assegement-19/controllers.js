const tasks = require("../models/taskModel");

exports.getTasks = (req, res) => {
    res.json(tasks);
};

exports.addTask = (req, res) => {

    const newTask = {
        id: tasks.length + 1,
        task: req.body.task
    };

    tasks.push(newTask);

    res.json({
        message: "Task Added",
        data: newTask
    });

};

exports.updateTask = (req, res) => {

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

};

exports.deleteTask = (req, res) => {

    const id = parseInt(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if(index !== -1){

        tasks.splice(index, 1);

        res.json({
            message: "Task Deleted"
        });

    }
    else{

        res.status(404).json({
            message: "Task Not Found"
        });

    }

};