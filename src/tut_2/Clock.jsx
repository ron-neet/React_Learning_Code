import { useEffect, useState } from "react"

const Clock = ({color}) => {
    const [time, setTime] = useState(0);

    useEffect(() => {
        setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

    }, []);

    return (
        <div style={{color:color, background:'black'}}>
            <h1> Digital Clock: {time} </h1>
        </div>
    )
}

export default Clock;
