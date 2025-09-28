import { useState } from "react";
import './Counter.css'
function Counter(){
    const [count,setCount]=useState(0);
    const increment = () => {
        setCount(count+1);
    }
    const decrement = () => {
        setCount(count-1);
    }
    const reset = () => {
        setCount(0);
    }
    return(
        <div className="counter">
            <h1>Counter</h1>
            <button className = "button"onClick={increment}>Increment</button>
            <button className = "button"onClick={decrement}>Decrement</button>
            <button className = "button"onClick={reset}>Reset</button>
            <h1>Count: {count}</h1>
                 
        </div>
     ); 
}
export default Counter
