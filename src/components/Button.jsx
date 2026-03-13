export default function Button({text, ...props}){

    return(
        
      <button className="py-2 px-3 font-bold text-lg bg-zinc-700 hover:bg-zinc-500 transition-colors duration-200 rounded-md active:scale-95"  {...props}>{text}</button>
       
    )
}