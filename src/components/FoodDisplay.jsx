import FoodItem from "./FoodItem"
import Button from "./Button"
import Select from "./Select"
import { useState } from "react"
export default function FoodDisplay({items, deleteItem, updateItem, header}){
const [editingId, setEditingID] = useState(null)
const [sortType, setSortType] = useState('')


function sortItems(items) {
    let foodItems = [...items]
    return [...foodItems].sort((a, b) => {
        if (sortType === "Due Date") return new Date(a.dueDate) - new Date(b.dueDate)
        if (sortType === "Name A-Z") return a.name.localeCompare(b.name)
        if (sortType === "Quantity Low to High") return a.qty - b.qty
        if (sortType === "Quantity High to Low") return b.qty - a.qty
        if(sortType ==="") return
    })
}

function onSave(item, loc){
    console.log(loc, item)
    updateItem(item, loc)
    setEditingID(null)
}


    return(
       <>
            <div className="w-full md:w-2/3 px-4">
            <Select options={["Due Date", "Name A-Z", "Quantity Low to High", "Quantity High to Low"]} label={"Sort By: "} onChange={(e) => setSortType(e.target.value)}/>
                <h1 className="font-extrabold text-2xl md:text-5xl mb-4">{header}</h1>
                <div className="flex flex-col gap-4">
                    {Object.entries(items).map(([location, foodItems]) => (
                        <div key={location} className="flex flex-col gap-4">
                            <h2 className="font-extrabold text-xl md:text-3xl py-3">{location} Items:</h2>
                            {sortItems(foodItems).map(item => (
                               <div className="flex flex-row items-center gap-2"> <FoodItem key={item._id} item={item} isEditing={editingId === item._id} onSave={(updatedItem) => onSave(updatedItem, location)} /> {!editingId && <Button text="Edit" onClick={() => setEditingID(item._id)}/>}<Button text="Delete" onClick={() => deleteItem(item._id, location)}/> </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </>
    )

}