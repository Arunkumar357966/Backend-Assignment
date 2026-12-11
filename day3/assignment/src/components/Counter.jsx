import React, { useState } from "react";
function Counter() {
    const [count, setCount] = useState(0);
    const increaseCount = () => {
        setCount(count + 1);
    };
    let message="" 
    if(count ===0){ 
        message="Please Wait"
    }
    else if(count %2 ==0){ 
        message="Patient go to Room 2"
    }
    else{ 
        message="Patient go to Room 1"
    }
    return (
        <div>
            <h1>Patient go to Room</h1>
            <h2>count:{count}</h2>
            <button onClick={increaseCount}>submit</button>
            <h3>{message}</h3>
        </div>
    )
}
export default Counter