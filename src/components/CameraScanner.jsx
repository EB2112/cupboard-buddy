
import { BrowserMultiFormatReader, BrowserCodeReader } from '@zxing/browser';


import { useRef, useEffect, useState} from 'react';


export default function CameraScanner({nameRef}){
const videoFeed = useRef()
const[text,setText] = useState("")
useEffect( () => {
   
    let stream

    async function getFoodFacts(barcode){
        const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`, {
            method :"GET",
            headers: {Authorization: "Basic " + btoa("off:off")}
        })
        const data = await res.json()
        return data
    }

    async function startCam(){
        try{
            
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
            videoFeed.current.srcObject = stream
            const codeReader = new BrowserMultiFormatReader()
            let scanned = false
            codeReader.decodeFromStream(stream, videoFeed.current, async (result, error) => {
                if (result && !scanned){ 
                    scanned = true
                 const barcode = result.getText()
        setText(`Scanned barcode: ${barcode} retrieving info...`)
        const data = await getFoodFacts(barcode)
        console.log(data)
        setText(data.product?.product_name)
        nameRef.current.value = data.product?.product_name
         
    }
        
        })
    }catch(err){
        console.log(err)
        setText("product not found, please enter Manually")
    }

    
   


}

startCam()
return () => {

    if (stream) {
           stream.getTracks().forEach(track => track.stop())
        }
}
}, [])


    return(<>
    <h1>Barcode Scanner</h1>
    <video className="w-full h-64  outline bg-slate-500" playsInline autoPlay ref={videoFeed} ></video>
    <p>{text}</p>
    </>)
}