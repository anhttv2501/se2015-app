import {useState} from 'react';
import {Table,Modal,Button,Form} from 'react-bootstrap';
import { students } from '../data';

function Vidu4() {
    const [show,setShow]=useState(false);
    const [student,setStudent]=useState(null);
    

    const handleShow=(s)=>{
        setStudent(s);
        setShow(true);
    }
  return (
    <div>
      <Table bordered hover className='mt-4' variant='primary'>
        <thead>
          <tr>
        <th>Student ID</th>
        <th>Full Name</th>
        <th>Email</th>
        <th>Gender</th>
        <th>Date of Birth</th>
       </tr>
        </thead>
       <tbody>
          {
        students.map((s)=>(
            <tr key={s.id} onClick={()=>handleShow(s)}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.gender}</td>
              <td>{s.dob}</td>
            </tr>
        ))
       }
       </tbody>
      </Table>
      
      <Modal show={show} onHide={()=>setShow(false)}>
         <Modal.Header closeButton>
           <h4>Student detail</h4>
         </Modal.Header>
         <Modal.Body>
            { student&&(
                <>
                <p><b>ID</b>: {student.id}</p>
                <p><b>Full name</b>: {student.name}</p>
                <p><b>Email</b>: {student.email}</p>
                <p><b>Gender</b>: {student.gender}</p>
                <p><b>Date of birth</b>: {student.dob}</p>
                </>
            )
            }
         </Modal.Body>
         <Modal.Footer>
            <Button onClick={()=>setShow(false)} variant='success'>Close</Button>
         </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Vidu4