import {
  Typography,
  Button,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Chip
} from "@mui/material";

import {
  Dashboard as DashboardIcon,
  AccountBalance,
  Logout,
  Shield
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const SIDEBAR_WIDTH = 250;
const NAVY_BLUE = "#154360";

export default function Loan() {

  const navigate = useNavigate();

  const [loanData, setLoanData] = useState(null);
  const [loading, setLoading] = useState(false);

  const rdId = localStorage.getItem("rdId"); 
  // make sure you store this after dashboard fetch

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // CALL LOAN ELIGIBILITY API
  const checkLoanEligibility = async () => {

    if (!rdId) {
      alert("RD Account not found");
      return;
    }

    try {

      setLoading(true);

      const res = await axios.get(
        `http://localhost:8080/api/rd/${rdId}/loan-eligibility`
      );

      setLoanData(res.data);

    } catch (err) {

      alert(err.response?.data || "Failed to check loan eligibility");

    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f4f7f9" }}>

      {/* SIDEBAR */}

      <Box
        sx={{
          width: SIDEBAR_WIDTH,
          bgcolor: "white",
          borderRight: "1px solid #eef2f6",
          display: "flex",
          flexDirection: "column"
        }}
      >

        <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 1.5 }}>
          <Shield sx={{ color: NAVY_BLUE, fontSize: 28 }} />
          <Typography variant="subtitle1" fontWeight="bold" sx={{ color: NAVY_BLUE }}>
            RD Secure Access
          </Typography>
        </Box>

        <List sx={{ px: 2, flexGrow: 1 }}>

          {/* Dashboard */}

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              sx={{ borderRadius: 2 }}
              onClick={() => navigate("/dashboard")}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <DashboardIcon sx={{ color: "#9ca3af" }} />
              </ListItemIcon>
              <ListItemText
                primary="Dashboard"
                primaryTypographyProps={{ color: "text.secondary" }}
              />
            </ListItemButton>
          </ListItem>

          {/* Loan */}

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton selected sx={{ borderRadius: 2 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <AccountBalance sx={{ color: NAVY_BLUE }} />
              </ListItemIcon>
              <ListItemText
                primary="Get Loan"
                primaryTypographyProps={{
                  fontWeight: "bold",
                  color: NAVY_BLUE
                }}
              />
            </ListItemButton>
          </ListItem>

        </List>

        <Box sx={{ p: 3 }}>
          <Button
            startIcon={<Logout />}
            fullWidth
            onClick={handleLogout}
            sx={{ color: "#d32f2f", fontWeight: "bold" }}
          >
            Logout Account
          </Button>
        </Box>

      </Box>


      {/* MAIN CONTENT */}

      <Box sx={{ flexGrow: 1, p: { xs: 3, md: 5 } }}>

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ color: NAVY_BLUE, mb: 3 }}
        >
          Loan Center
        </Typography>


        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            border: "1px solid #eef2f6",
            maxWidth: 500
          }}
        >

          <Typography variant="body1" sx={{ mb: 2 }}>
            Check if your RD account is eligible for a secured loan.
          </Typography>

          <Button
            variant="contained"
            onClick={checkLoanEligibility}
            disabled={loading}
            sx={{
              bgcolor: NAVY_BLUE,
              textTransform: "none",
              fontWeight: "bold",
              "&:hover": { bgcolor: "#0e314a" }
            }}
          >
            {loading ? "Checking..." : "Check Loan Eligibility"}
          </Button>


          {/* RESULT */}

          {loanData && (
            <Box sx={{ mt: 4 }}>

              {loanData.eligible ? (

                <>
                  <Chip
                    label="Eligible"
                    sx={{
                      bgcolor: "#e8f5e9",
                      color: "#2e7d32",
                      fontWeight: "bold",
                      mb: 2
                    }}
                  />

                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Loan Range
                  </Typography>

                  <Typography
                    variant="h4"
                    fontWeight="bold"
                    sx={{ color: "#2e7d32" }}
                  >
                    ₹{loanData.minLoanAmount} - ₹{loanData.maxLoanAmount}
                  </Typography>

                </>

              ) : (

                <>
                  <Chip
                    label="Not Eligible"
                    sx={{
                      bgcolor: "#ffebee",
                      color: "#c62828",
                      fontWeight: "bold",
                      mb: 2
                    }}
                  />

                  <Typography>
                    {loanData.message}
                  </Typography>

                </>

              )}

            </Box>
          )}

        </Paper>

      </Box>

    </Box>
  );
}