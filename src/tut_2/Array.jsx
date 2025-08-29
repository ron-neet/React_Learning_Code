import ToggleUser from "../tut/ToggleUser";
import User from "../tut_2/User"

function Array() {
    const userData = [
        {
            name: "Ronit",
            age: "12",
            email: "ronitstha17@gmail.com"
        },
        {
            name: "Shrestha",
            age: "1",
            email: "stha17@gmail.com"
        }
    ];

    return (
        <div>
            <h1> Array in React </h1>{
                userData.map((user)=>(
                    <div> 
                        <User data={user}/>
                        </div>
                ))
            }
            <table border="1">
                <thead>
                    <tr>
                        <th> Name </th>
                        <th> Age </th>
                        <th> Email </th>
                    </tr>
                </thead>
                <tbody>
                    {userData.map((user) => (
                        <tr key={user.name}>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Array;
