
import { BrowserMultiFormatReader, BrowserCodeReader } from '@zxing/browser';

import { useRef, useEffect, useState} from 'react';


export default function CameraScanner({}){
const videoFeed = useRef()
const[text,setText] = useState("")
useEffect( () => {
   
    let stream

    async function startCam(){
        try{
            
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
            videoFeed.current.srcObject = stream
            const codeReader = new BrowserMultiFormatReader()
            codeReader.decodeFromStream(stream, videoFeed.current, (result, error) => {
                if (result){ console.log(result.getText()); setText(result.getText())}

        })
    }catch(err){
        console.log(err)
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
    <h1>camera</h1>
    <video className="w-full h-64  outline bg-slate-500" playsInline autoPlay ref={videoFeed} ></video>
    <p>{text}</p>
    </>)
}