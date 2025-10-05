const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express();
const TodoModel = require("./MongoDB/todo")

mongoose.connect("mongodb://127.0.0.1:27017/test")

app.use(cors());
app.use(express.json());

app.post('/add', (req, res)=>{
    const task = req.body.task;
    TodoModel.create({ task : task});
    try{
        res.status(200).json('Task add successfully')
    }
    catch(err){
         res.status(500).json('some error to add task')
    }
})

app.listen(3001, ()=>{
    console.log('connect successfully');
})
