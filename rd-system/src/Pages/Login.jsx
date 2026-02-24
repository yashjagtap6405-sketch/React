import { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Link,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Divider
} from "@mui/material";
import {
  Shield,
  PersonOutline,
  LockOutlined,
  VerifiedUserOutlined,
  GppGoodOutlined
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  // Preserved your exact state
  const [form, setForm] = useState({
    adharno: "",
    acno: ""
  });

  // Preserved your exact handleChange
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Preserved your exact handleLogin API call
  const handleLogin = async (e) => {
  e.preventDefault();

  const res = await fetch("http://localhost:8080/api/user/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form)
  });

  if (res.ok) {
    const user = await res.json();

    console.log("Logged in user:", user);

    // 🔴 THIS WAS MISSING (CRITICAL)
    localStorage.setItem("userId", user.userId);

    // optional but useful later
    localStorage.setItem("user", JSON.stringify(user));

    navigate("/dashboard");
  } else {
    alert("Invalid Aadhaar or Account Number");
  }
};

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#F4F7F9" }}>
      {/* Top Header */}
      <Box sx={{ bgcolor: "white", py: 2, display: "flex", justifyContent: "center", alignItems: "center", borderBottom: "1px solid #E0E0E0" }}>
        <Shield sx={{ color: "#2A628F", mr: 1 }} />
        <Typography variant="h6" sx={{ color: "#1A3A5A", fontWeight: 700 }}>
          RD Account Secure Access
        </Typography>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 4 }}>
        <Paper elevation={3} sx={{ p: 5, width: "100%", maxWidth: 450, borderRadius: 3, mx: 2 }}>
          <Typography variant="h4" textAlign="center" fontWeight="bold" gutterBottom sx={{ color: "#1A1A1A" }}>
            Sign in to RD Account
          </Typography>
          
          <Typography variant="body2" textAlign="center" color="text.secondary" mb={4}>
            Enter your Aadhaar and Account number to securely access your portal
          </Typography>

          {/* Form bounded to your handleLogin */}
          <Box component="form" onSubmit={handleLogin}>
            
            {/* Aadhaar Input */}
            <Box mb={3}>
              <Typography variant="body2" fontWeight={600} mb={1} sx={{ display: 'flex', alignItems: 'center' }}>
                <VerifiedUserOutlined sx={{ fontSize: 16, mr: 0.5, color: '#555' }} /> Aadhaar Number *
              </Typography>
              <TextField
                fullWidth
                placeholder="0000 0000 0000"
                name="adharno"
                value={form.adharno}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutline sx={{ color: "#888" }} />
                    </InputAdornment>
                  ),
                  sx: { bgcolor: "white", borderRadius: 2 }
                }}
              />
            </Box>

            {/* Account Input */}
            <Box mb={2}>
              <Typography variant="body2" fontWeight={600} mb={1} sx={{ display: 'flex', alignItems: 'center' }}>
                <LockOutlined sx={{ fontSize: 16, mr: 0.5, color: '#555' }} /> Account Number *
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter your account number"
                name="acno"
                value={form.acno}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined sx={{ color: "#888", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  sx: { bgcolor: "white", borderRadius: 2 }
                }}
              />
            </Box>

            {/* Remember Me & Forgot Details */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <FormControlLabel
                control={<Checkbox size="small" />}
                label={<Typography variant="body2">Remember Me</Typography>}
              />
              <Link href="#" underline="none" variant="body2" sx={{ color: "#2A628F", fontWeight: 500 }}>
                Forgot Details?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                py: 1.5,
                bgcolor: "#2A628F",
                fontSize: "1rem",
                fontWeight: "bold",
                borderRadius: 2,
                "&:hover": { bgcolor: "#1A4A6E" }
              }}
            >
              LOGIN
            </Button>

            <Divider sx={{ my: 3 }} />

            <Typography textAlign="center" variant="body2">
              Don't have an account?{" "}
              <Link 
                component="button" 
                type="button" 
                onClick={() => navigate("/register")} 
                underline="none" 
                sx={{ color: "#2A628F", fontWeight: 600 }}
              >
                Register
              </Link>
            </Typography>
          </Box>
        </Paper>

        {/* Security Badge */}
        <Typography variant="caption" sx={{ mt: 3, display: "flex", alignItems: "center", color: "#888" }}>
          <GppGoodOutlined sx={{ fontSize: 16, mr: 0.5 }} /> End-to-End Encrypted Secure Access
        </Typography>
      </Box>

      {/* Bottom Footer */}
      <Box sx={{ bgcolor: "white", py: 2, px: 4, display: "flex", justifyContent: "space-between", borderTop: "1px solid #E0E0E0", flexWrap: 'wrap' }}>
        <Typography variant="caption" color="text.secondary">
          © 2026 RD Account Secure Access. All rights reserved.
        </Typography>
        <Box>
          <Link href="#" underline="none" variant="caption" color="text.secondary" sx={{ mr: 2 }}>Privacy Policy</Link>
          <Link href="#" underline="none" variant="caption" color="text.secondary">Terms of Service</Link>
        </Box>
      </Box>
    </Box>
  );
}