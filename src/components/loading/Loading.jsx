import React from 'react'
import { AiOutlineLoading3Quarters } from "react-icons/ai";
const Loading = () => {
    return (
        <>
            <div dir="ltr" className="loading-1 flex items-center justify-center gap-x-2 border border-black/10 p-4 rounded-md w-fit absolute z-40 bg-white right-1/2 translate-x-1/2">
                <h2 className="font-bold">Connecting to server...</h2>
                <AiOutlineLoading3Quarters className="animate-spin"/>
            </div>
        </>
    )
}
export default Loading
