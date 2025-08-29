import { useState } from "react"
// Radio and Dropdown 
function Radio() {
    const [gender, setGender] = useState("Male");
    const [location, setLocation] = useState("Kathmandu");
    return (
        <div>
            <h1> Radio and Dropdown</h1>
            <text> Select the gender </text>
            <br />
            <input type="radio" onChange={(event) => setGender(event.target.value)}
                checked={gender == 'male'} name="gender" value={"Male"} id="male" />
            <label htmlFor="male">Male</label>
            <br />
            <input type="radio" onChange={(event) => setGender(event.target.value)}
                checked={gender == 'female'} name="gender" value={"Female"} id="female" />
            <label htmlFor="female">Female</label>
            <br />
            <text>Selected gender : {gender}</text>

            
            <br />
            <text> Select the Venue : {location}</text><br />
            <select defaultValue={"Kathmandu"} onChange={(event)=>setLocation(event.target.value)}>
                <option value={"Noida"}> Noida </option>
                <option value={"Kathmandu"}> Kathmandu </option>
                <option value={"Pokhara"}> Pokhara </option>
            </select>

        </div>
    )
}

export default Radio