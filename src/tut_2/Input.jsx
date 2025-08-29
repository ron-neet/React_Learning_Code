import { useState } from "react"

function Input() {
    const [name, setName] = useState("")
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")

    return (
        <div>
            <input type="text" value={name} onChange={(event) => setName(event.target.value)} />
            <input type="text" value={password} onChange={(event) => setPassword(event.target.value)} />
            <input type="text" value={email} onChange={(event) => setEmail(event.target.value)} />
            <h1>{name}</h1>
            <h1>{password}</h1>
            <h1>{email}</h1>

            <button onClick={() => { setName(""); setPassword(""); setEmail("") }} > Clear Value </button>
        </div>
    )
}
export default Input 