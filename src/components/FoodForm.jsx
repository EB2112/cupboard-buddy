import Input from "./Input"
import Select from "./Select"
import Button from "./Button"
import { useRef, useState} from "react"
import CameraScanner from "./CameraScanner"


export default function FoodForm({submitFood,  handlePopup, locations, handleSaveLocation}){
const [showInput, setShowInput] = useState(false)
const location = useRef()
const name = useRef()
const qty = useRef()
const dueDate = useRef()
const newOption = useRef()

function handleSubmit(){
    const enteredName = name.current.value
    const enteredQty = qty.current.value
    let enteredDate = dueDate.current.value
    const enteredLocation = location.current.value
    if(enteredDate){
        const [year, month, day] = enteredDate.split("-")
        enteredDate = new Date(year, month - 1, day).toLocaleDateString("en-US")
    } else{
        enteredDate = "Indefinite"
    }
    
   const item = {
    name: enteredName,
    qty: enteredQty,
    dueDate: enteredDate
   }

   submitFood(item, enteredLocation)
   name.current.value = ""
   qty.current.value= ""
   dueDate.current.value = ""
   location.current.value=""
   handlePopup("You have successfully submitted an item.", "Item Submitted!" )
}

    return(
        <>
        <CameraScanner nameRef={name}/>
        <div className="w-full max-w-2xl px-4">
            <Input ref={name} type={"text"} label={"Food Name"}/>
            <Input ref={qty} type={"number"} label={"Quantity"}/>
            <div className="flex flex-col gap-2 my-4">
            <Select ref={location} options = {locations} label={"Location"}/>{ !showInput && <Button text={"New Location"} onClick={() => setShowInput(true)}/>}
            {showInput && <div className="flex flex-col gap-2">
            <Input ref={newOption} type={"text"} label={"New Location"}/> <Button text={"Save Location"} onClick={() => {setShowInput(false); handleSaveLocation(newOption.current.value)}}/>
                </div>}
            </div>
            <Input ref={dueDate} className="w-full" type={"date"} label={"Best By or Expiry Date. Put no date if item lasts indefinitely."}/>
            
            <p className="flex justify-end gap-4 mt-4"> <Button onClick={handleSubmit} text={"Save"}/>
                <Button text={"Cancel"}/></p>
        </div>
        </>
    )
}