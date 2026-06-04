import {useState} from 'react';
import {Button} from 'react-bootstrap';

function Vidu1() {
    const [counter,setCounter] =useState(0);
    const handleIncrease=()=>{
        setCounter(counter+1);
    }
    const handleDecrease=()=>{
        if(counter>0){
            setCounter(counter-1);
        }
    }
  return (
    <div>
       <h3>Counter: {counter}</h3>
       <Button onClick={handleDecrease} className='me-3' variant='primary'>Decreasing</Button>
        <Button onClick={handleIncrease} variant='primary'>Increasing</Button>
    </div>
  )
}

export default Vidu1