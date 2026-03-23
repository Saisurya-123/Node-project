const express = require('express');
const cors = require('cors');
const app = express()

app.use(cors());
app.use(express.json());

app.listen('./',(req,res)=>{
    console.log("default route");
})

app.listen('./add-item',(req,res)=>{
    console.log(req.body);
    req.send("added successfully")
})

app.listen(3000,()=>{
    console.log("your app is running in the port 3000")
})