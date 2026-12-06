import React, { useState } from "react"

function Age() {
    const [age, setAge] = useState("")
    const numerAge = Number(age)

    return (
        <div>
            <input
                type="number"
                placeholder="Enter your age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />
            {age !== "" && Number(numerAge) && numerAge >= 0 && (
                <h1>
                    {numerAge < 13
                        ? "Child"
                        : numerAge <= 19
                            ? "Teenager"
                            : "Adult"}
                </h1>
            )}
        </div>
    )
}
export default Age