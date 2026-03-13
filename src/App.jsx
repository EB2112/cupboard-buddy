import { useState } from 'react'
import SideBar from './components/SideBar'
import Input from './components/Input'
import FoodForm from './components/FoodForm'
import Button from './components/Button'
import FoodDisplay from './components/FoodDisplay'
import WelcomePage from './components/WelcomePage'
import PopUp from './components/PopUp'
import InfoPage from './components/InfoPage'
function App() {
const  [selectedTab, setSelectedTab] = useState('welcome')
const [foodInventory, setFoodInventory] = useState({})
const [locations, setLocations] = useState([])
const [popupContent, setPopupContent] = useState({message: "", info: ""})
const [showPopup, setShowPopup] = useState(false)
const [fadeOut, setFadeOut] = useState(false)


async function handleTabSelect(tab){
  if(tab ==="display"){
   await fetchFoodItems()
    setSelectedTab("display")
  }
  if(tab ==="form"){
    setSelectedTab("form")
  }
  if(tab === "info"){
     await fetchFoodItems()
    setSelectedTab("info")
  }
}

function handlePopup(message, info){
setPopupContent({message, info})
setShowPopup(true)
setFadeOut(false)
setTimeout(() => {
   setShowPopup(false)
}, 1500);
setTimeout(() => {
    setFadeOut(true)
}, 1200);
}

async function fetchFoodItems(){
 const items = await fetch("/api/food", {
    method: "GET"
  }).then(res => res.json())
  const formatted = Object.fromEntries(items.map(loc => [loc.name, loc.items]))
  setLocations(Object.keys(formatted))
  setFoodInventory(formatted)
}

function handleSaveLocation(location){

  setLocations(prevLocations => {
    return[...prevLocations, location]
  })
}


async function handleFoodSubmit(item, location){

   await fetch("/api/food",{
    method: "POST",
    headers: {
            "Content-Type": "application/json"
        },
    body: JSON.stringify({item, location})
  })

}


 async function handleUpdateItem(item, location){
  await fetch("/api/food", {
    method:"PUT",
    headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({item,location})
  }
  
  )
  fetchFoodItems()
  }


 async function handleDeleteFoodItem(id, location) {
    await fetch("/api/food",{
    method: "DELETE",
    headers: {
            "Content-Type": "application/json"
        },
    body: JSON.stringify({id, location})
  })
  setFoodInventory(prevInven =>{
    let newInventory;
    newInventory = {...prevInven,
      [location]: prevInven[location].filter((item) => item._id != [id])
    }
    return newInventory
  })
  handlePopup("You have deleted and item.", "Item deleted!")
  }

 function findExpiringFoods(){
const fiveDaysAhead = new Date()
fiveDaysAhead.setDate(fiveDaysAhead.getDate() + 5)

const filtered = Object.entries(foodInventory).reduce((acc, [location, items]) => {
        const expiring = items.filter(item => {
            if (item.dueDate === "Indefinite") return false
            const date = new Date(item.dueDate)
            return date <= fiveDaysAhead && date >= new Date()
        })
        if (expiring.length > 0) acc[location] = expiring
        return acc
    }, {})

    return filtered

}
  return (
    <main className='min-h-screen md:h-screen flex flex-col md:flex-row gap-8'>
      <div className="md:hidden flex items-center bg-zinc-800 px-4 py-3 w-full">
            <h2 className="font-extrabold text-xl">CUPBOARD BUDDY</h2>
        </div>

        
        <h2 className="hidden md:block absolute top-0 font-extrabold text-[2rem] px-2">
            CUPBOARD BUDDY
        </h2>
      <SideBar selectedTab={handleTabSelect}/>
      {showPopup && <PopUp message={popupContent.message} info={popupContent.info} fadeOut={fadeOut}/>}
      <div className="flex-1 px-4 pt-4 md:pt-16">
      {selectedTab === "welcome" && <WelcomePage/>}
      {selectedTab === "display" && <FoodDisplay header="INVENTORY"items={foodInventory} getItems={fetchFoodItems} deleteItem ={handleDeleteFoodItem} updateItem={handleUpdateItem}/>}
      {selectedTab === "form" && <FoodForm submitFood={handleFoodSubmit} handlePopup={handlePopup} locations ={locations} handleSaveLocation={handleSaveLocation}/>}
      {selectedTab === "info" && <InfoPage items={findExpiringFoods()}/>}
      </div>
    </main>
  )
}

export default App
