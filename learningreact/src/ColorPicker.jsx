import { useState } from "react";
import './ColorPicker.css'
function ColorPicker(){
    const [color,setColor]=useState("#ffffff");
    const handleColor = (e) => {
        setColor(e.target.value);
    }
    return(
        <div className="color" style={{backgroundColor:color}}>
            <h1>Color Picker</h1>
            <input type="color" onChange={handleColor}/>
            <h1 >Color: {color}</h1>
        </div>    )
}
export default ColorPicker
