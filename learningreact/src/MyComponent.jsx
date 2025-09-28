import {useState} from "react";
function MyComponent(){
    const[car,setCar]=useState({year: 1997,make:"Ford",model:"Mustang"});
    const handleYearChange = (e) => {
        setCar(c => ({...c,year:e.target.value}));
    }
    const handleMakeChange = (e) => {
        setCar(c => ({...c,make:e.target.value}));
    }
    const handleModelChange = (e) => {
        setCar(c => ({...c,model:e.target.value}));
    }
    const[food,setFood]=useState(["apple","banana","orange"])
    return(
        <div>
            <h1>My Component</h1>
            <p>Your fav car is {car.year} {car.make} {car.model}</p>
            <input type="number" value={car.year} onChange={handleYearChange}/><br/>
            <input type="text" value={car.make} onChange = {handleMakeChange}/><br/>
            <input type="text" value={car.model} onChange = {handleModelChange}/><br/>
            <br></br>
            <h1>FoodList</h1>
        </div>
    )
}
export default MyComponent 