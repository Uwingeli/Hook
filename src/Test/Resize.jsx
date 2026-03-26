import { useState, useEffect } from "react";

function Resize() {
    const[width, setWidth] =useState(window.innerWidth);
    const[height, setHeight]=useState(window.innerHeight);

    useEffect(() =>{
            window.addEventListener("resize", handleResize);
            console.log("Eventlistener added");

        return() => {
            window.removeEventListener("resize", handleResize);
            console.log("Event Listener removed");
        }
    }, []);

    useEffect(() => {
        document.title= `Size: ${width} * ${height}`
    },[width, height]);

    function handleResize(){
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    return(
        <>
        <p className="font-semibold text-lg">Window Width: {width}</p>
        <p className="font-semibold text-lg">Window Height:{height}</p>
        </>
    )
}
export default Resize;