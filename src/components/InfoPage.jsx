import FoodDisplay from "./FoodDisplay";

export default function InfoPage({items}){

    console.log(items)
    
    return(
        <FoodDisplay header="EXPIRING SOON"items = {items}/>
    )
}