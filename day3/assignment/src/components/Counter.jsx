import React, { useState } from "react";
function Counter() {
    const [count, setCount] = useState(0);
    const increaseCount = () => {
        setCount(count + 1);
    };
    return (
        <div>
            <p>count:{count}</p>
            <button onClick={increaseCount}>Increase Count</button>
            {count===0 && 
            <p>please wait...</p>
            }
            {count >0 && count %2=== 0 && 
            <p>Patient go to Room 2</p>
            }
            {count %2!== 0 && 
            <p>Patient go to Room 1</p>
            }

        </div>
    )
}
export default Counter