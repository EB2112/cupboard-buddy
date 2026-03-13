export default function Input({type, label, ref, ...props}){
    return(
        <p className="flex flex-col gap-1 my-4">
            <label className="text-lg font-bold">{label}</label>
            <input ref={ref}className="w-full rounded border-b-2 border-zinc-700 bg-transparent focus:outline-none focus:border-zinc-500 transition-colors duration-200 p-2 text-base"type={type} required />
        </p>
    )
}