import Button from "./Button"
import { useState } from "react"
export default function SideBar({selectedTab}){
    const [menuOpen, setMenuOpen] = useState(false)
    return(
        <aside className="border-b border-zinc-800 backdrop-blur-sm bg-zinc-900/80 md:mt-12 md:w-72 md:min-h-screen md:rounded-r-xl bg-zinc-900 text-stone-50 md:px-8 md:py-16 md:flex md:flex-col md:gap-8">
             <button className="md:hidden p-4 text-left font-bold text-xl"onClick={() => setMenuOpen(prev => !prev)}>☰ Menu</button>
             <div className={`flex flex-col gap-4 p-4 md:flex md:flex-col md:gap-8 ${menuOpen ? "flex" : "hidden"} md:flex`}>
           <Button onClick={()=> selectedTab("display")} text={"Food Inventory"}/>
           <Button onClick={()=> selectedTab("form")}text={"Add Food Items"}/>
           <Button onClick ={() => selectedTab("info")}text={"Info"}/>
           </div>
        </aside>
    )
}