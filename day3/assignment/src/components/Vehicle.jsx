import { useState } from "react"

function Vehicle(){ 
    let[Vehicle,setVehicle] = useState()

    function Speed(){ 
        if(Vehicle >80){ 
            setVehicle("Over Speeding")
        }
        else if(Vehicle >=40 && Vehicle <80){ 
            setVehicle("Normal Speed")
        }
        else{ 
            setVehicle("Too Slow")
        }
    }
    return( 
        <div>
            <p>{Vehicle}</p>
            <input type="number" onChange={(e)=>setVehicle(e.target.value)} />
            <button onClick={Speed}>Speed</button>
        </div>
    )
}
export default Vehicle