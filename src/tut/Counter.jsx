import {useState} from "react"

const Counter=()=>{
    const [counter, setCounter] = useState(0);
    const [rCounter, setRCounter] = useState(10);
    return(
        <div>
            <h1> Counter:{counter} </h1>
            <button onClick={()=>setCounter(counter+1)}>Update Counter </button>

            <h1> Reverse Counter : {rCounter}</h1>
            <button onClick={()=>setRCounter(rCounter-1)}>Reverse Counter</button>
        </div>
    )
}

export default Counter