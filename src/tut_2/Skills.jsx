import { useState } from "react"

function Skills() {
    const [skills,setSkills] = useState([]);
    
    const handleSkills=(event)=>{
        if(event.target.checked){
            setSkills([...skills, event.target.value])
        }else{
            setSkills([...skills.filter((items)=>items!=event.target.value)])
        }
    }
    return (
       <div>
        <h1> Select the skills</h1>
            <input type="checkbox" onChange={handleSkills} value="php" id="php" />
            <label htmlFor="php">PHP</label>
            <br />
            <input type="checkbox" onChange={handleSkills} value="java" id="java" />
            <label htmlFor="java">JAVA</label>
            <br />
            <input type="checkbox" onChange={handleSkills} value="ruby" id="ruby" />
            <label htmlFor="ruby">Ruby</label>
            <br />
            <input type="checkbox" onChange={handleSkills} value="react" id="react" />
            <label htmlFor="react">REACT</label>
            <br />
            <text>{skills.toString()} </text>
       </div>
    )
}

export default Skills