import {
  Container,
  Typography,
  Button,
  Box,
  Divider,
  Modal,
  TextField
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [rdAccount, setRdAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  const [form, setForm] = useState({
    address: "",
    mobile: "",
    dob: "",
    gender: "",
    rdStartDate: "",
    rdAmount: "",
    panNo: "",
    occupation: ""
  });

  // 🔹 fetch RD (single source of truth)
  const fetchRdAccount = () => {
    axios
      .get(`http://localhost:8080/api/rd/user/${userId}`)
      .then((res) => {
        setRdAccount(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response && err.response.status === 404) {
          setRdAccount(null);
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }
    fetchRdAccount();
  }, [userId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreateRD = async () => {
    try {
      await axios.post(
        `http://localhost:8080/api/rd/create/${userId}`,
        form
      );

      setOpenModal(false);
      fetchRdAccount(); // 🔥 THIS IS THE KEY
    } catch (err) {
      alert("Failed to create RD account");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        User Dashboard
      </Typography>

      <Divider sx={{ mb: 3 }} />

      {/* ❌ RD NOT EXISTS */}
      {!rdAccount && (
        <Box>
          <Typography variant="h6" gutterBottom>
            No RD Account Found
          </Typography>

          <Button
            variant="contained"
            onClick={() => setOpenModal(true)}
          >
            Create RD Account
          </Button>
        </Box>
      )}

      {/* ✅ RD EXISTS */}
      {rdAccount && (
        <>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6">RD Account Summary</Typography>
            <Typography>Status : ACTIVE</Typography>
            <Typography>Monthly RD Amount : ₹{rdAccount.rdAmount}</Typography>
            <Typography>RD Start Date : {rdAccount.rdStartDate}</Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6">Holder Details</Typography>
            <Typography>Mobile : {rdAccount.mobile}</Typography>
            <Typography>PAN : {rdAccount.panNo}</Typography>
            <Typography>Occupation : {rdAccount.occupation}</Typography>
          </Box>
        </>
      )}

      <Divider sx={{ mt: 4, mb: 2 }} />

      <Button variant="outlined" color="error" onClick={handleLogout}>
        Logout
      </Button>

      {/* 🔹 CREATE RD MODAL */}
      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "white",
            p: 4,
            width: 400,
            borderRadius: 2
          }}
        >
          <Typography variant="h6" mb={2}>
            Create RD Account
          </Typography>

          <TextField name="address" label="Address" fullWidth margin="dense" onChange={handleChange} />
          <TextField name="mobile" label="Mobile" fullWidth margin="dense" onChange={handleChange} />
          <TextField
  name="dob"
  label="Date of Birth"
  type="date"
  fullWidth
  margin="dense"
  InputLabelProps={{ shrink: true }}
  onChange={handleChange}
/>
          <TextField name="gender" label="Gender" fullWidth margin="dense" onChange={handleChange} />
          <TextField
  name="rdStartDate"
  label="RD Start Date"
  type="date"
  fullWidth
  margin="dense"
  InputLabelProps={{ shrink: true }}
  onChange={handleChange}
/>
          <TextField name="rdAmount" label="Monthly Amount" fullWidth margin="dense" onChange={handleChange} />
          <TextField name="panNo" label="PAN" fullWidth margin="dense" onChange={handleChange} />
          <TextField name="occupation" label="Occupation" fullWidth margin="dense" onChange={handleChange} />

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleCreateRD}
          >
            Submit
          </Button>
        </Box>
      </Modal>
    </Container>
  );
}