import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  Button,
  Modal,
  FormControl,
  OutlinedInput,
  FormHelperText,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";

export default function StudentAPI() {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [mob, setMob] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !mob || !email) {
      alert("All fields required");
      return;
    }

    const payload = { name, mob, email };
    console.log(payload); // POST API later
    alert("Submitted");

    setOpen(false);
    setName("");
    setMob("");
    setEmail("");
  };

  useEffect(() => {
    axios
      .get("http://localhost:8080/Duser")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [res.data];
        setData(list);
      })
      .catch((err) => {
        console.error("FETCH ERROR:", err);
      });
  }, []);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
  };

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        Insert Info
      </Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={style}>
          <Typography variant="h6" mb={2}>
            Enter Student Details
          </Typography>

          <form onSubmit={handleSubmit}>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <OutlinedInput
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <FormHelperText>Required</FormHelperText>
            </FormControl>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <OutlinedInput
                placeholder="Mobile"
                value={mob}
                onChange={(e) => setMob(e.target.value)}
              />
              <FormHelperText>Required</FormHelperText>
            </FormControl>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <OutlinedInput
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <FormHelperText>Required</FormHelperText>
            </FormControl>

            <Button type="submit" variant="contained" fullWidth>
              Submit
            </Button>
          </form>
        </Box>
      </Modal>

      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Email</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No data found
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.mob}</TableCell>
                  <TableCell>{row.email}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
