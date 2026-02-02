import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';


export default function Deletebutton(){
    return(

        <>
        <Button variant="outlined" startIcon={<DeleteIcon />}>
  Delete
</Button>

        </>
    )
}