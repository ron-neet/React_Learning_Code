import { useState } from "react"
import ToggleUser from "./ToggleUser"

function Toggle() {
    const [display, setDisplay] = useState(true);
    const [count, setCount] = useState(true);

    return (
        <div>
        
            {/* For Single Case Only
             <button onClick={() => setDisplay(!display)}> Toggle </button>  */}
            {
                // Toggle Component 
                display ? <ToggleUser /> : null
                
                // Toggle Tag
                // display ? <h1> Ronit Shrestha </h1> : null
            }

            {/* For Multiple Case */}
            <button onClick={()=>setCount(count+1)}> Update Counter </button>
            {
                count==0?<h1> Condition 0 </h1>:
                count==1?<h1> Condition 1 </h1>:
                count==2?<h1> Condition 2 </h1>:
                count==3?<h1> Condition 3 </h1>:
                count==4?<h1> Condition 4 </h1>:
                null
            }
            
        </div>
    )
}

export default Toggle