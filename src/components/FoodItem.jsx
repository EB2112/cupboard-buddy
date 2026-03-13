
import { useState } from "react";
import Button from "./Button";
export default function FoodItem({item, isEditing, onSave}){
    let expired;
    const [editedItem, setEditedItem] = useState({
        _id: item._id,
        name: item.name,
        qty: item.qty,
        dueDate: item.dueDate
    })
 
function handleChange(field, value){

    setEditedItem(prevItem => {
        return ({...prevItem,
            [field] : value
        })
    })
}



function fromInputDate(dateStr) {
    if(dateStr ==="Indefinite" || !dateStr){
        return "Indefinite"
    }
    const [year, month, day] = dateStr.split("-")
    return new Date(year, month - 1, day).toLocaleDateString("en-US")
}

function expiryCalculation(){
    if(item.dueDate === "Indefinite" || !item.dueDate){
        
        return null
    }
const difference = Math.ceil((new Date(item.dueDate) - new Date()) /1000/60/60/24)
if (difference < 0){
    expired= true
}
return difference

}

const remainingDays = Math.abs(expiryCalculation())
    return(
        <>
        <div className="p-2 h-auto flex flex-col md:flex-row md:gap-8 gap-1 font-semibold text-sm md:text-lg bg-zinc-900 rounded-xl shadow-md border border-zinc-700 w-full">
                {isEditing ? <input type="text" value={editedItem.name} onChange={(e) => handleChange("name", e.target.value)} /> : <div>Item: {item.name}</div>}
                  {isEditing ? <input type="number" value={editedItem.qty} onChange={(e) => handleChange("qty", e.target.value)}/> : <div>Qty: {item.qty}</div> }  
                   {isEditing ? <input type="date" value={editedItem.dueDate} onChange={(e) => handleChange("dueDate", e.target.value)} /> :<div >Exp: {item.dueDate}</div> } 
                    <div className={expired ? "bg-red-500 rounded p-1 " : "text-green-400"}>
                {item.dueDate === "Indefinite" ? "No expiry" : expired ? `${remainingDays} day(s) past date` : `${remainingDays} day(s) until date`}</div>
              
                    </div>{ isEditing && <Button text="Save" onClick={() => {onSave({
                        _id: editedItem._id,
                        name: editedItem.name,
                        qty: Number(editedItem.qty),
                        dueDate: fromInputDate(editedItem.dueDate)});console.log(editedItem.dueDate)} }/>}</> 
    )        
}