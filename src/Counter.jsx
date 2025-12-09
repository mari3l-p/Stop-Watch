import React, {useState} from "react";

function Counter() {

    const [count, setCount] = useState(0);

    const incrementCount = () => {
        setCount(count => count + 1)
        setCount(count => count + 1)
        setCount(count => count + 1)
    };

    const decrementCount = () => {
        setCount(count => count - 1)
        setCount(count => count - 1)
        setCount(count => count - 1)
    }

    const resetCount = () => setCount(0)

    return(
        <div className="counter-container">
            <p className="count-display" >Count: {count} </p>
            <button className="counter-btn" onClick={decrementCount}>Decrement -</button>
            <button className="counter-btn" onClick={resetCount}>Reset</button>
            <button className="counter-btn" onClick={incrementCount}>Increment +</button>
        </div>
    )
}

export default Counter;