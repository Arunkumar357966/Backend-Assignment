import React, { useState } from 'react'

function App() {
    const [age, setAge] = useState("")

    let message = ""

    if (age === "") {
        message = "Please enter your age"
    }
    else if (Number(age) < 13) {
        message = "Child"
    }
    else if (Number(age) <= 19) {
        message = "Teenager"
    }
    else {
        message = "Adult"
    }

    return (
        <div>
            <h1>Age Checker</h1>

            <input type="number" placeholder="Enter your age" value={age} onChange={(e) => setAge(e.target.value)}/>

            <h2>{message}</h2>
        </div>
    )
}

export default App
