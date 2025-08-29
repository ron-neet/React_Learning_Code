import { useState } from "react";

function NameChange() {
    
    const [name, setName] = useState("Ronit Shrestha");

    const handleName = () => {
        setName("Ron Shrestha")
    }
    return (
        <div>
            <text> My name is {name} </text>
            <button onClick={handleName}> Change Name </button>
        </div>
    )
}

export default NameChange