export default function PopUp({message, info, fadeOut}){
    
    return (
        <div className={`w-fit flex flex-col gap-4 mx-auto p-8 text-center align-center absolute top-0 left-0 right-0  bg-zinc-50 text-slate-700 rounded transition-opacity duration-300 ${fadeOut ?  "opacity-0" : "opacity-100" }`}>
            <h3 className="font-semibold text-[1.5rem] uppercase">{info}</h3>
            <p className="uppercase">{message}</p>
        </div>
    )
}