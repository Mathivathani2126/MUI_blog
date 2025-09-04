import { Box,Button,Container,TextField,Typography } from '@mui/material'

const Form_mui = () => {
  return (
    <Container maxWidth="sm" sx={{mt:4}}>
        <Typography variant='h5'>
            Contact Form
        </Typography>
        <br/>
        <Box sx={{display: 'flex', flexDirection: 'Column', gap: '2'}} >
            <TextField label='Name' variant='outlined'/>
            <TextField label='Email' variant='outlined'/>
            <TextField label='Message' multiline rows={4} variant='outlined'/>
            <br/>
            <Button variant='contained' color='error'>Send</Button>
        </Box>
    </Container>
  )
}

export default Form_mui
