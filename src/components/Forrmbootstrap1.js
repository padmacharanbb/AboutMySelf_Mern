import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Form ,Button} from 'react-bootstrap';

const Forrmbootstrap1 = () => {
  return (
    <div >
<Container >
    <h3> Registration Form</h3>
    <Form style={{maxWidth:'500px'}}>
        <Form.Group className='mb-3'>
            <Form.Label>Name</Form.Label>
            <Form.Control type='text' placeholder='Enter your Name'></Form.Control>
        </Form.Group>

        <Form.Group className='mb-3'>
            <Form.Label>phone</Form.Label>
            <Form.Control type='phone' placeholder='Enter your Ph.no'></Form.Control>
        </Form.Group>

         <Form.Group className='mb-3'>
            <Form.Label>Address</Form.Label>
            <Form.Control type='textarea' placeholder='Address'></Form.Control>
        </Form.Group>

        <Button  type='submit' variant='primary'> send</Button>

    </Form>
</Container>
</div>
  
  )
}

export default Forrmbootstrap1
