const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const Todo = require("../models/Todo")

// this commented code for storing data in json file.

// const filePath = path.join(__dirname, "../data/todos.json");

router.get("/", async(req, res) => {

    // const data = fs.readFileSync(filePath, "utf8");

    try {
        const todos = await Todo.find() 
        res.json(todos);
    } catch (error) {

         res.status(500).json({
            message: error.message
         });
    }
    
});


router.get("/:id", async(req, res) => {

     try {
        const todo = await Todo.findById(req.params.id);

        if(!todo){
           return res.status(404).json({
                message: "Todo not found"
            })
        }

         res.json(todo)
         
     } catch (error) {
         res.status(500).json({
                message: error.message
            })
     }

});

 


    router.post("/", async (req, res) => {

    try {

        const todo = await Todo.create({

            title: req.body.title,

            description: req.body.description

        });

        res.status(201).json(todo);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});




    // const data = fs.readFileSync(filePath, "utf8");

    // const todos = JSON.parse(data);

    // const newTodo = {

    //     id: Date.now(),

    //     title: req.body.title,

    //     description: req.body.description,

    //     completed: false

    // };

    // todos.push(newTodo);

    // fs.writeFileSync(
    //     filePath,
    //     JSON.stringify(todos, null, 2)
    // );

    // res.status(201).json({
    //     message: "Todo Added Successfully",
    //     todo: newTodo
    // });

 
router.put("/:id", async(req, res) => {
    try {
        const updateTodo = await Todo.findByIdAndUpdate(
        req.params.id,

        req.body,

        {
            new : true
        }
    
    
    );

    res.json(updateTodo);

    } catch (error) {
        
        res.status(500).json({
            message: error.message
        });

    }
    // const id = Number(req.params.id);

    // const data = fs.readFileSync(filePath, "utf8");

    // const todos = JSON.parse(data);

    // const index = todos.findIndex((todo) => todo.id === id);

    // if (index === -1) {

    //     return res.status(404).json({

    //         message: "Todo not found"

    //     });

    // }

    // todos[index] = {

    //     ...todos[index],

    //     title: req.body.title,

    //     description: req.body.description,

    //     completed: req.body.completed

    // };

    // fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));

    // res.json({

    //     message: "Todo Updated",

    //     todo: todos[index]

    // });

});


router.delete("/:id", async (req, res) => {

    try {

        await Todo.findByIdAndDelete(req.params.id);

        res.json({
            message: "Todo deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// router.delete("/:id", (req, res) => {

//     const id = Number(req.params.id);

//     const data = fs.readFileSync(filePath, "utf8");

//     const todos = JSON.parse(data);

//     const updatedTodos = todos.filter((todo) => todo.id !== id);

//     if (todos.length === updatedTodos.length) {

//         return res.status(404).json({

//             message: "Todo not found"

//         });

//     }

//     fs.writeFileSync(filePath, JSON.stringify(updatedTodos, null, 2));

//     res.json({

//         message: "Todo Deleted Successfully"

//     });

// });
     
 

module.exports = router;