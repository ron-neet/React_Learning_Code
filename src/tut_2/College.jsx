import Student from "../tut_2/Student"

const College = ({ college }) => {
    return (
        <div>
            <h1>Name: {college.name} </h1>
            <ul>
                <li>{college.website}</li>
                <li> <Student student={college.student} /></li>
            </ul>
        </div>
    )
}
export default College