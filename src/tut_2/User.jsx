function User({name="Ronit Shrestha", data }){
    return(
        <div>
            <h1> User Component :{name} </h1>
            <h3> name : {data.name}</h3>
        </div>
    )
}

export default User