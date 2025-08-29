function Event() {

    function fun() {
        alert("Hello Fool!")
    }
    return (
        <div>
            <button onClick={fun}>Click Me!</button>
        </div>
    )
}

export default Event