import { useState } from 'react'

function Temperature() { 
     let[msg,setMsg]=useState('')

     function feverCheck() {
    if(msg >=40){ 
        setMsg('Temperature is too high!')
    }
    else if(msg >=30 && msg <40){
        setMsg('Temperature is too Normal!')
    }
    else{
        setMsg('Temperature is too low!')
    }
}
    return (
        <div>
            <p>{msg}</p>
            <input type="number"  onChange={(e) =>setMsg(e.target.value)} />
            <button onClick={()=>feverCheck()}>Send</button>
        </div>
    )
} 

export default Temperature