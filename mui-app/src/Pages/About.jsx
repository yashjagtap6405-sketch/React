import Typography from '@mui/material/Typography';
import { FormControl } from '@mui/material';
import FilledInput from '@mui/material/FilledInput';
import Button from '@mui/material/Button';
import InputLabel from '@mui/material/InputLabel';
import { useState } from 'react';


export default function About() {

 const [n1,setN1]=useState(0) 
 const [n2,setN2]=useState(0)
 const [Ans,setans]=useState(0)  

let setn1=(e)=>{ setN1(e.target.value)}
let setn2=(e)=>{setN2(e.target.value)}


let add=()=>{
  let ans= Math.floor( Number(n1) + Number(n2) )
  setans(ans)
  }


  return (
    <><Typography variant="h4">
      About Page
    </Typography>
    
    <FormControl variant="filled">
        <InputLabel htmlFor="component-filled" >Number </InputLabel>
        <FilledInput id="component-filled" defaultValue="Enter number one" onChange={setn1} />
      </FormControl>
      <FormControl variant="filled">
        <InputLabel htmlFor="component-filled">Number</InputLabel>
        <FilledInput id="component-filled" defaultValue="Enter number two" onChange={setn2} />
      </FormControl>
      <Button variant="outlined" onClick={add}>Get answer</Button>
      <h1 >{Ans}</h1>


      </>

  );
}


