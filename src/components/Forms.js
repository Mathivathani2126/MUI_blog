import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Form, Button } from 'react-bootstrap';
const Forms = () => {
  return (
    <div>
      <Container className='mt-4' style={{maxWidth:'500px'}}>
        <h3>Registration Form</h3>
        <Form style={{maxWidth:'500px'}}>
            <Form.Group className='mb-3'>
                <Form.Label>Name</Form.Label>
                <Form.Control type='text' placeholder='Enter your name'></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Reg No</Form.Label>
                <Form.Control type='text' placeholder='Enter your RegNo'></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Phone</Form.Label>
                <Form.Control type='number' placeholder='Enter your Ph No'></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Email</Form.Label>
                <Form.Control type='text' placeholder='Enter your email'></Form.Control>
            </Form.Group>

            <Button type='submit' variant='contained' color='error'>Submit</Button>
        </Form>
      </Container>
    </div>
  )
}

export default Forms
