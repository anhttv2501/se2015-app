import {useState,useEffect} from 'react';
import {Button} from 'react-bootstrap';

function Hook1() {
   const [countA,setCounterA]=useState(0);
   const [countB,setCounterB]=useState(0);
   const [fullname,setFullName]=useState({name:'tu',family:'no'})
   //th1 
   useEffect(()=>{
       setFullName({name:'anh Tuan',family:'Ha'})
   },[countB]);
   //th2 rong
   useEffect(()=>{
      console.log('array rong')
   },[]);
   //th3
   useEffect(()=>{
     
   },[countA]);
   useEffect(()=>{
     setFullName({name:'hoa hao',family:'le'})
   },[countB]);
   const handlecreaseA=()=>{
    setCounterA(countA+1)
   }
   const handlecreaseB=()=>{
    setCounterB(countB+1)
   }

  return (
    <div>
      <h3>
        Counter A:{fullname.name}<br/>
        Counter B: {countB}<br/>
        <Button onClick={handlecreaseA} variant='primary' style={{width:200}} className='me-4'>increasing A</Button>
        <Button onClick={handlecreaseB} variant='success' style={{width:200}}>increasing B</Button>
      </h3>
    </div>
  )
}

export default Hook1