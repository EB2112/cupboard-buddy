export default function Select({options, label, ref, ...props }){

    return(
        <p className="flex flex-col gap-1 my-4">
            <label className="text-lg font-bold">{label}</label>
            <select  ref={ref} className="text-lg font-bold border-b-2 border-zinc-700 focus:outline-none focus:border-zinc-500" {...props}>
                <option value="">Select an option</option>
                {options.map(option =>{
                    return <option value={option}>{option}</option>
                })}</select>
        </p>
    )
}