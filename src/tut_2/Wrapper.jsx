function Wrapper({children}){
    return(
        <div style={{color:"green", border:"5px solid green", width:"300px"}}>  
            <h1> Hello React Users! </h1>
            <hr />
            {children}
        </div>
    )
}

export default Wrapper;