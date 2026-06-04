import {Row,Col,Card,Button,Form} from 'react-bootstrap';
import {books} from '../data';
import {useState} from 'react';

function Bai5() {
    const categories=[
        'All Categories',
        ...new Set(books?.map((b)=>b.category))
    ]
    const authors=[
        "All Authors",
        ...new Set(books?.map((b)=>b.author))
    ]

    const [selectcat,setSelectcat]=useState('All Categories');
    const [selectauthor,setSelectauthor]=useState('All Authors');
    const [search,setSearch]=useState("");
    const filterBooks= books.filter((b)=>{
        const matchCat= selectcat==='All Categories' || b.category===selectcat;
        const matchAuth= selectauthor==='All Authors' || b.author===selectauthor
        const matchSearch=b.title.toLowerCase().includes(search.toLowerCase());
        return matchAuth && matchCat && matchSearch
    })

  return (
    <div>
      <Row className='mt-4' ><h2 className='text-center'>LIST BOOKS</h2></Row>
      <Row className='mt-3'>
        <Col md={3} >
         <Form.Select value={selectcat} onChange={e=>setSelectcat(e.target.value)}>
           {categories?.map((c,index)=>(
            <option key={index}>
              {c}
            </option>
           ))}
         </Form.Select>
        </Col>
        <Col md={3}>
           <Form.Select value={selectauthor} onChange={e=>setSelectauthor(e.target.value)}>
             {
              authors?.map((a,index)=>(
                <option key={index}>{a}</option>
              ))
           }
           </Form.Select>          
        </Col>
        <Col md={6}>
           <Form.Control 
           value={search}
           onChange={e=>setSearch(e.target.value)}
           placeholder='enter title to search'
           />
        </Col>
      </Row>
      <Row className='mt-3'>
        <Button className='ms-auto' style={{width:200}} variant='success'>Borrow</Button>
      </Row>
      <Row>
        {
            filterBooks?.map((b)=>(
                <Col className='mt-4' md={3} key={b.id}>
                <Card className='p-2'>
                    <Card.Img src={b.image} height={150} />
                    <Card.Title>{b.title}</Card.Title>
                    <hr/>
                    <div><b>Author: </b>{b.author}</div>
                    <div><b>Categoty: </b>{b.category}</div>
                    <p><b>Rating: </b>{b.rating}</p>
                    <p><b>Avariable Copies: </b>{b.availableCopies}</p>
                    <p><b>Total Copies: </b>{b.totalCopies}</p>
                </Card>
                </Col>
            ))
        }
      </Row>
    </div>
  )
}

export default Bai5