import TableTaskChild from "./TableTaskchild"

 function TableTask (){

    const Std = [
        {rollno : 1, name : "Arun",grade : "A" },
        {rollno : 2,name : "Rahul",grade : "B"},
        {rollno : 3,name : "Anitha",grade : "A+"}
    ]

    return(
        <div className=""> 
        <TableTaskChild Std={Std}/>
       </div>
    )
 }
 export default TableTask