import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Modal,
  FormControl,
  OutlinedInput,
  FormHelperText,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";

export default function StudentAPI() {
  const [nm, setName] = useState("");
  const [mob, setMob] = useState("");
  const [email, setEmail] = useState("");
  const [created_at, setCreatedAt] = useState("");

  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [studentEnquiry, setStudentEnquiry] = useState("");

let Savestud=()=>{
  alert("you click me"+nm+mob+email+created_at)
}

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8080/sstud");
      setData(res.data);
    } catch (err) {
      console.error("API ERROR:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!studentEnquiry.trim()) return;

    try {
      await axios.post("http://localhost:8080/sstud", {
        student_enquiry: studentEnquiry,
      });

      setStudentEnquiry("");
      setOpen(false);
      fetchStudents();
    } catch (err) {
      console.error("POST ERROR:", err);
    }
  };

  const modalStyle = {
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
        Add Student
      </Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={modalStyle}>
          <Typography variant="h6" mb={2}>
            Add Student
          </Typography>

          <form onSubmit={handleSubmit}>
            <FormControl fullWidth>
              <OutlinedInput
                value={nm}
                onChange={(e) => setName(e.target.value)}
                placeholder="enter full name"
              />
              <FormHelperText>Required</FormHelperText>
            </FormControl>

            <FormControl fullWidth>
              <OutlinedInput
                value={mob}
                onChange={(e) => setMob(e.target.value)}
                placeholder="mobile"
              />
              <FormHelperText>Required</FormHelperText>
            </FormControl>

            <FormControl fullWidth>
              <OutlinedInput
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
              />
              <FormHelperText>Required</FormHelperText>
            </FormControl>

            <FormControl fullWidth>
              <OutlinedInput
                value={created_at}
                onChange={(e) => setCreatedAt(e.target.value)}
                placeholder="created at"
              />
              <FormHelperText>Required</FormHelperText>
            </FormControl>

            <Button onClick={Savestud}
              type="submit"
              variant="contained"
              sx={{ mt: 2 }}
              fullWidth
            >
              Save
            </Button>
          </form>
        </Box>
      </Modal>

      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Student Enquiry</TableCell>
              <TableCell>Course ID</TableCell>
              <TableCell>Course Name</TableCell>
              <TableCell>Duration</TableCell>
              <TableCell>Fee</TableCell>
              <TableCell>Full Name</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Student ID</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((row) => (
              <TableRow key={row.stud_id}>
                <TableCell>{row.student_enquiry}</TableCell>
                <TableCell>{row.course_id}</TableCell>
                <TableCell>{row.course_name}</TableCell>
                <TableCell>{row.duration}</TableCell>
                <TableCell>{row.fee}</TableCell>
                <TableCell>{row.full_name}</TableCell>
                <TableCell>{row.mobile_number}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.create_at}</TableCell>
                <TableCell>{row.stud_id}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
