function TableTaskChild ({Std}){

  return (
<div className="" >
<table>
    <thead>
        <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Grade</th> 
        </tr>
    </thead>

    <tbody>
        {
            Std.map((Students,i)=>(
                <tr key={i}>
                    <td>{Students.rollno}</td>
                    <td>{Students.name}</td>
                    <td>{Students.grade}</td>
                </tr>
            ))
        }
    </tbody>
    
</table>
</div>
  )
}
export default TableTaskChild
