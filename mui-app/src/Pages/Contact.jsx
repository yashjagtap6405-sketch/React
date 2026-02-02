import Typography from '@mui/material/Typography';

import Button from '@mui/material/Button';
import { useState } from 'react';

export default function Contact() {
  const [nm,setNm]=useState("")            
  let getnm=(e)=>{
   setNm(e.target.value)
  }
 
   function test(){
    alert("you click me"+nm)
  }
  
  
  
  
  return (
    <> 
      
    <Typography variant="h4">
      Contact Page
    </Typography>
    Name <input type='text' onChange={getnm}></input>
    <Button variant="outlined" onClick={test}>Outlined</Button>
    <h1>{nm}</h1>                          
    </>
  );
}

