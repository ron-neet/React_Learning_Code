const Student = ({ student }) => {
    return (
        <div>
            {
                student.map((stu, index) => (
                    <ul key={index}>
                        <li>{stu.name}</li>
                        <li>{stu.age}</li>
                    </ul>
                ))
            }
        </div>
    )
}
export default Student;
