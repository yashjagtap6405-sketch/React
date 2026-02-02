import Button from '@mui/material/Button';
import axios from 'axios';

export default function Covidapi() {

  function Api() {
    axios
      .get("https://api.rootnet.in/covid19-in/stats/latest")
      .then(res => {
        console.log(res.data);
      })
      .catch(err => {
        console.error(err);
      });
  }

  return (
    <>
      <h1>This is Covidapi</h1>
      <Button color="secondary" onClick={Api}>
        Call API
      </Button>
    </>
  );
}
