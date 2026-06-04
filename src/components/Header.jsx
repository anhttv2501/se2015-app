import {Navbar,Nav,Form,Button} from 'react-bootstrap';
import {NavLink} from 'react-router-dom';

function Header() {
  return (
    <Navbar bg='primary'>
       <Navbar.Brand href='/home'>SE2015</Navbar.Brand>
       <Nav className='me-auto'>
         <NavLink className='p-3' style={({isActive})=>({
           color:isActive?'chocolate':'#fff',
           textDecoration:'none',
           fontSize:'20px'
         })} to='/bai4'>
         Bai 4
         </NavLink>
         <NavLink className='p-3' style={({isActive})=>({
           color:isActive?'chocolate':'#fff',
           textDecoration:'none',
           fontSize:'20px'
         })} to='/bai5'>
         Bai 5
         </NavLink>
         <NavLink className='p-3' style={({isActive})=>({
           color:isActive?'chocolate':'#fff',
           textDecoration:'none',
           fontSize:'20px'
         })} to='/vidu4'>
         Vi du 4
         </NavLink>
       </Nav>
       <Form className='d-flex'>
        <Form.Control className='me-4' type='search' placeholder='search'/>
        <Button className='me-4' variant='outline-light' >Search</Button>
       </Form>
    </Navbar>
  )
}

export default Header