import { Button, Card, CardActions, CardContent, Grid, Typography } from '@mui/material'
import React from 'react'

const Post = () => {
  return (
   <>
   <Card sx={{ 
        backgroundImage:'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeX4Ig-bEsCh8edu0LRKyf_66t_sUih8Ib0874sz_o9U_qjrdtiStmfmhjwQnZOSCZLaI&usqp=CAU")',
      color:'black',
     backgroundPosition:'center',
     backgroundSize:'cover',
     padding:2
   }}>
    <CardContent>
        <Typography>Title of the blog post</Typography>
        <Typography>The Material UI Card component includes several complementary utility components to handle various use cases.If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.

</Typography>
    </CardContent>
    <CardActions>
        <Button variant='contained' color='Secondary'>Read more</Button>
    </CardActions>
   </Card>
   <br/>
  <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
   <Grid size={6}>
     <Card sx={{
        backgroundImage: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeX4Ig-bEsCh8edu0LRKyf_66t_sUih8Ib0874sz_o9U_qjrdtiStmfmhjwQnZOSCZLaI&usqp=CAU")',
      color:'black',
     backgroundPosition:'center',
     backgroundSize:'cover',
     padding:2
   }}>
    <CardContent>
        <Typography>Title of the blog post</Typography>
        <Typography>The Material UI Card component includes several complementary utility components to handle various use cases.If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.

</Typography>
    </CardContent>
    <CardActions>
        <Button variant='contained' color='Secondary'>Read more</Button>
    </CardActions>
   </Card>
   
   </Grid>
    <Grid size={6}>
     <Card sx={{
        backgroundImage: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeX4Ig-bEsCh8edu0LRKyf_66t_sUih8Ib0874sz_o9U_qjrdtiStmfmhjwQnZOSCZLaI&usqp=CAU")',
      color:'black',
     backgroundPosition:'center',
     backgroundSize:'cover',
     padding:2
   }}>
    <CardContent>
    <Typography>Title of the blog post</Typography>
    <Typography>The Material UI Card component includes several complementary utility components to handle various use cases.If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.
    </Typography>
    </CardContent>
    <CardActions>
        <Button variant='contained' color='Secondary'>Read more</Button>
    </CardActions>
   </Card>
   
   </Grid>
    <Grid size={6}>
     <Card sx={{
        backgroundImage: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeX4Ig-bEsCh8edu0LRKyf_66t_sUih8Ib0874sz_o9U_qjrdtiStmfmhjwQnZOSCZLaI&usqp=CAU")',
      color:'black',
     backgroundPosition:'center',
     backgroundSize:'cover',
     padding:2
   }}>
    <CardContent>
        <Typography>Title of the blog post</Typography>
        <Typography>The Material UI Card component includes several complementary utility components to handle various use cases.If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.

</Typography>
    </CardContent>
    <CardActions>
        <Button variant='contained' color='Secondary'>Read more</Button>
    </CardActions>
   </Card>
   
   </Grid>
   </Grid>
   </>
        
    
  )
}

export default Post