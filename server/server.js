import express, { json } from 'express';
import { connect } from 'mongoose';
import {FoodStorage} from './Models/Pantry.js'
const PORT = process.env.PORT || 3001
const DB_URL = 'mongodb://127.0.0.1:27017/cupboard-buddy'
const app = express();

app.use(json())

app.get("/api/food", async (req,res) =>{
    const items =  await FoodStorage.find({})
    
    res.send(items)
})
app.post("/api/food", async (req,res) =>{
    const {item, location } = req.body
    await FoodStorage.findOneAndUpdate(
        {name: location},
        {$push : {items: item}},
        {upsert: true}
    )
})
app.put("/api/food", async(req,res) => {
    console.log("hit")
    try{
        const {item, location} = req.body
        console.log(item,location)
       const result=  await FoodStorage.updateOne(
            {name: location, "items._id": item._id},
            {$set : {"items.$" : item}}
        )
        console.log("result", result)
        res.status(200).json({message: "updated item"})
    }catch(err){
        res.status(500).json({error: err.message})
    }
})
app.delete("/api/food", async (req, res) =>{
    
    try{
    const {id, location} = req.body
    await FoodStorage.updateOne(
        {name: location},
        {$pull: {items :{ _id : id}}}
    )
    res.status(200).json({message: "item deleted"})
    }catch(err){
        res.status(500).json({error: err.message})
    }
})

connect(DB_URL).then(() =>{
console.log("MongoDB connected")
}).then(() =>{
    app.listen(PORT, () =>{
    console.log("server listening")
})
}).catch((err) =>{
    console.log(err, "error")
})

