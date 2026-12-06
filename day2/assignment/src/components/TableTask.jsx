function TableTask(){
    return(
        <div>
            <h1>Student Details</h1>
            <table className="Table-Task" border="1">
                <thead>
                    <tr>
                    <td>Roll No</td>
                    <td>Name</td>
                    <td>Grade</td>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Anitha</td>
                        <td>A</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Rahul</td>
                        <td>B</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Deepak</td>
                        <td>A+</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
export default TableTask
