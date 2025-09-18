import React, {useState} from 'react'
import PchFormStudent from './PchFormStudent';

export default function PchListStudent() {
    // mock data
    const studentsInit = [
        { id: 1, name: "Nguyễn Văn Huỳnh", age: 20 },
        { id: 2, name: "Trần Thị Phương", age: 21 },
        { id: 3, name: "Lê Văn Cò", age: 19 },
        { id: 4, name: "Phạm Thị Định", age: 22 },
        { id: 5, name: "Mai Văn Tài", age: 20 }
    ];
    // state
    const [students, setStudent] = useState(studentsInit)

    // add
    const handleSubmit = (param)=>{
        console.log("param:",param);
        
        const newStudents = [...students, param];
        setStudent(newStudents)

        
    }

  return (
    <div>
        <h2>DANH SÁCH SINH VIÊN</h2>
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
                {
                    students.map((stud, index)=>{
                        return (
                            <tr>
                                <td>{stud.id}</td>
                                <td>{stud.name}</td>
                                <td>{stud.age}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>

        <PchFormStudent onSubmit={handleSubmit}/>
    </div>
  )
}