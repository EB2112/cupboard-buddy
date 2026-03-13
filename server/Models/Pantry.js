import mongoose from 'mongoose';

const Schema = mongoose.Schema

const FoodItemSchema = new Schema({
    name: String,
    qty: Number,
    dueDate: String
})
const FoodStorageSchema = new Schema({
    name: String,
    items: [FoodItemSchema]
})

export const FoodItem = mongoose.model("FoodItem", FoodItemSchema)
export const FoodStorage = mongoose.model("FoodStorage", FoodStorageSchema)