import {
  Typography,
  Button,
  Box,
  Modal,
  TextField,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Grid,
  Chip,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  Alert
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  AccountBalanceWallet,
  Payment,
  Assessment,
  Logout,
  Add,
  TrendingUp,
  AccountBalance,
  Shield,
  PersonOutline,
  CreditCard,
  VerifiedUser
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SIDEBAR_WIDTH = 250;
const NAVY_BLUE = "#154360";
const NAVY_BLUE_HOVER = "#0e314a";

const cardStyle = {
  p: 3,
  borderRadius: 3,
  boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
  border: "1px solid #eef2f6",
  bgcolor: "white"
};

const primaryButtonStyle = {
  bgcolor: NAVY_BLUE,
  color: "white",
  boxShadow: "none",
  textTransform: "none",
  fontWeight: "bold",
  borderRadius: 2,
  px: 3,
  py: 1,
  "&:hover": {
    bgcolor: NAVY_BLUE_HOVER,
    boxShadow: "none"
  }
};

export default function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [user, setUser] = useState(null);
  const [rdAccount, setRdAccount] = useState(null);
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [payoutDialogOpen, setPayoutDialogOpen] = useState(false);
  const [payoutData, setPayoutData] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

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

  const fetchUser = () => {
    axios
      .get(`http://localhost:8080/api/user/${userId}`)
      .then((res) => setUser(res.data))
      .catch(() => console.error("Failed to load user"));
  };

  const fetchRdAccount = () => {
    axios
      .get(`http://localhost:8080/api/rd/user/${userId}`)
      .then((res) => {
        setRdAccount(res.data);
        setLoading(false);
        
        // --- Added localStorage setup here ---
        if (res.data && res.data.rid) {
          localStorage.setItem("rdId", res.data.rid);
        }
        // -------------------------------------

        if (res.data && res.data.active) {
          fetchTransactions(res.data.rid);
        } else {
          setTransactions([]);
        }
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setRdAccount(null);
          setLoading(false);
        }
      });
  };

  const fetchTransactions = (rdAccountId) => {
    axios
      .get(`http://localhost:8080/api/rd/transaction/summary/${rdAccountId}`)
      .then((res) => setSummary(res.data));

    axios
      .get(`http://localhost:8080/api/rd/transaction/history/${rdAccountId}`)
      .then((res) => setTransactions(res.data));
  };

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }
    fetchUser();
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
      fetchRdAccount();
      setSnackbar({
        open: true,
        message: "RD Account created successfully!",
        severity: "success"
      });
    } catch {
      setSnackbar({
        open: true,
        message: "Failed to create RD account. Please try again.",
        severity: "error"
      });
    }
  };

  // --- MATURITY PAYOUT CHECK LOGIC ---
  const handleGetPayout = () => {
    if (!rdAccount) return;
    
    // Calculates a local estimate (No API call)
    const totalPaid = summary?.totalAmountPaid || 0;
    const estimatedInterest = totalPaid * 0.07; 
    
    setPayoutData({
      closureType: "ESTIMATED MATURITY",
      payoutAmount: Math.round(totalPaid + estimatedInterest)
    });
    
    setPayoutDialogOpen(true);
  };

  // --- BUTTON TO APPLY MATURITY PAYOUT ---
  const handleConfirmMaturityPayout = async () => {
    try {
      const res = await axios.post(
        `http://localhost:8080/api/rd/${rdAccount.rid}/payout`
      );

      setSnackbar({
        open: true,
        message: `Maturity payout of ₹${res.data.payoutAmount} added successfully!`,
        severity: "success"
      });

      setPayoutDialogOpen(false);
      
      // Clearing UI state locally after payout processing
      setTransactions([]);
      setSummary(null);
      fetchRdAccount(); 

    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data || "Failed to apply payout.",
        severity: "error"
      });
    }
  };
  // ----------------------------------------------------

  const handleRequestClose = () => {
    setConfirmOpen(true);
  };

  const confirmCloseAccount = async () => {
    setConfirmOpen(false);
    try {
      const res = await axios.post(
        `http://localhost:8080/api/rd/${rdAccount.rid}/close`
      );

      setSnackbar({
        open: true,
        message: `Account Closed! Final Payout: ₹${res.data.payoutAmount}`,
        severity: "success"
      });

      fetchRdAccount();
      setTransactions([]);
    } catch (err) {
      const errorMessage = err.response?.data || "An unexpected error occurred.";
      setSnackbar({
        open: true,
        message: errorMessage,
        severity: "error"
      });
    }
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar({ ...snackbar, open: false });
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const getStatusChip = (status) => {
    switch (status?.toUpperCase()) {
      case "SUCCESS":
      case "COMPLETED":
        return <Chip label="Completed" size="small" sx={{ bgcolor: "#e8f5e9", color: "#2e7d32", fontWeight: 600 }} />;
      case "PENDING":
        return <Chip label="Pending" size="small" sx={{ bgcolor: "#e3f2fd", color: "#1976d2", fontWeight: 600 }} />;
      case "FAILED":
      case "REJECTED":
        return <Chip label="Rejected" size="small" sx={{ bgcolor: "#ffebee", color: "#c62828", fontWeight: 600 }} />;
      default:
        return <Chip label={status} size="small" />;
    }
  };

  if (loading) return <Typography sx={{ p: 4 }}>Loading...</Typography>;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f4f7f9" }}>
      {/* SIDEBAR */}
      <Box sx={{ width: SIDEBAR_WIDTH, bgcolor: "white", borderRight: "1px solid #eef2f6", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 1.5 }}>
          <Shield sx={{ color: NAVY_BLUE, fontSize: 28 }} />
          <Typography variant="subtitle1" fontWeight="bold" sx={{ color: NAVY_BLUE }}>
            RD Secure Access
          </Typography>
        </Box>
        <List sx={{ px: 2, flexGrow: 1 }}>
          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton selected sx={{ borderRadius: 2 }}>
              <ListItemIcon sx={{ minWidth: 40 }}><DashboardIcon sx={{ color: NAVY_BLUE }} /></ListItemIcon>
              <ListItemText primary="Dashboard" primaryTypographyProps={{ fontWeight: "bold", color: NAVY_BLUE }} />
            </ListItemButton>
          </ListItem>

          {/* GET LOAN BUTTON */}
          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton sx={{ borderRadius: 2 }} onClick={() => navigate("/loan")}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <AccountBalance sx={{ color: "#9ca3af" }} />
              </ListItemIcon>
              <ListItemText primary="Get Loan" primaryTypographyProps={{ color: "text.secondary" }} />
            </ListItemButton>
          </ListItem>
        </List>
        <Box sx={{ p: 3 }}>
          <Button startIcon={<Logout />} fullWidth onClick={handleLogout} sx={{ color: "#d32f2f", fontWeight: "bold" }}>
            Logout Account
          </Button>
        </Box>
      </Box>

      {/* MAIN */}
      <Box sx={{ flexGrow: 1, p: { xs: 3, md: 5 } }}>
        
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ color: NAVY_BLUE }}>User Dashboard</Typography>
        </Box>

        {/* USER CARD */}
        {user && (
          <Paper elevation={0} sx={{ ...cardStyle, mb: 4, display: "flex", alignItems: "center", gap: 6 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <PersonOutline sx={{ color: NAVY_BLUE }} />
              <Box>
                <Typography variant="caption" fontWeight="bold">NAME</Typography>
                <Typography variant="body1" fontWeight="bold" sx={{ color: NAVY_BLUE }}>
                  {user.fullName || user.fullname}
                </Typography>
              </Box>
            </Box>
            <Box>
              <Typography variant="caption" fontWeight="bold">CITY</Typography>
              <Typography variant="body1" fontWeight="bold" sx={{ color: NAVY_BLUE }}>{user.city}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" fontWeight="bold">AADHAAR</Typography>
              <Typography variant="body1" fontWeight="bold" sx={{ color: NAVY_BLUE }}>
                **** **** {user.adharno?.slice(-4)}
              </Typography>
            </Box>
          </Paper>
        )}

        {/* NO RD ACCOUNT */}
        {!rdAccount ? (
          <Paper elevation={0} sx={{ ...cardStyle, p: 6, textAlign: "center", border: "1px dashed #cfd8dc" }}>
            <Typography variant="h6" color="text.secondary">No RD Account Found</Typography>
            <Button variant="contained" startIcon={<Add />} onClick={() => setOpenModal(true)} sx={{ ...primaryButtonStyle, mt: 2 }}>
              Create RD Account
            </Button>
          </Paper>
        ) : (
          <>
            {/* SUMMARY CARDS */}
            <Typography variant="subtitle1" fontWeight="bold" sx={{ color: NAVY_BLUE, mb: 2 }}>
              Account Summary
            </Typography>

            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6} md={4}>
                <Paper elevation={0} sx={cardStyle}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="caption" fontWeight="bold">Monthly RD Amount</Typography>
                    <AccountBalanceWallet sx={{ color: NAVY_BLUE }} />
                  </Box>
                  <Typography variant="h4" fontWeight="bold" sx={{ color: NAVY_BLUE }}>₹{rdAccount.rdAmount}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Start Date: {rdAccount.rdStartDate}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Paper elevation={0} sx={cardStyle}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="caption" fontWeight="bold">Total Amount Paid</Typography>
                    <TrendingUp sx={{ color: NAVY_BLUE }} />
                  </Box>
                  <Typography variant="h4" fontWeight="bold" sx={{ color: NAVY_BLUE }}>
                    ₹{summary?.totalAmountPaid ?? 0}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Status: {rdAccount.active ? "ACTIVE" : "CLOSED"}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Paper elevation={0} sx={cardStyle}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="caption" fontWeight="bold">Total Transactions</Typography>
                    <Assessment sx={{ color: NAVY_BLUE }} />
                  </Box>
                  <Typography variant="h4" fontWeight="bold" sx={{ color: NAVY_BLUE }}>
                    {summary?.totalTransactions ?? 0}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            {/* HOLDER DETAILS */}
            <Paper elevation={0} sx={{ ...cardStyle, mb: 4, display: "flex", gap: 6 }}>
              <CreditCard sx={{ color: NAVY_BLUE }} />
              <Typography variant="subtitle2" fontWeight="bold">Holder Details</Typography>

              <Box>
                <Typography variant="caption" fontWeight="bold">NAME</Typography>
                <Typography variant="body2" fontWeight="bold">{rdAccount.fullName}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" fontWeight="bold">ACCOUNT NO</Typography>
                <Typography variant="body2" fontWeight="bold">{rdAccount.acno}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" fontWeight="bold">AADHAAR</Typography>
                <Typography variant="body2" fontWeight="bold">{rdAccount.adharno}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" fontWeight="bold">CITY</Typography>
                <Typography variant="body2" fontWeight="bold">{rdAccount.city}</Typography>
              </Box>
            </Paper>

            {/* STATUS */}
            <Paper elevation={0} sx={{ ...cardStyle, mb: 4, display: "flex", gap: 6 }}>
              <VerifiedUser sx={{ color: NAVY_BLUE }} />
              <Typography variant="subtitle2" fontWeight="bold">Account Status</Typography>

              {rdAccount.active ? (
                <Chip label="ACTIVE" sx={{ bgcolor: "#e8f5e9", color: "#2e7d32", fontWeight: 800 }} />
              ) : (
                <Chip label="CLOSED" sx={{ bgcolor: "#ffebee", color: "#c62828", fontWeight: 800 }} />
              )}
            </Paper>

            {/* ACTIONS */}
            {rdAccount.active && (
              <Box sx={{ mb: 4, display: "flex", gap: 2 }}>
                <Button variant="outlined" sx={{ px: 3, fontWeight: "bold", borderColor: NAVY_BLUE, color: NAVY_BLUE }} onClick={handleGetPayout}>
                  Check Expected Payout
                </Button>
                <Button variant="outlined" color="error" sx={{ px: 3, fontWeight: "bold" }} onClick={handleRequestClose}>
                  Close Account
                </Button>
              </Box>
            )}

            {/* TRANSACTIONS */}
            {rdAccount.active && (
              <Paper elevation={0} sx={{ ...cardStyle, p: 0 }}>
                <Box sx={{ p: 3, borderBottom: "1px solid #eef2f6" }}>
                  <Typography variant="h6" fontWeight="bold">Transaction History</Typography>
                </Box>

                <Table>
                  <TableHead sx={{ bgcolor: "#f9fbfd" }}>
                    <TableRow>
                      <TableCell>Date</TableCell>
                      <TableCell>Period</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Penalty</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {transactions.map((tx) => (
                      <TableRow key={tx.tid}>
                        <TableCell>{tx.transactionDate}</TableCell>
                        <TableCell>{tx.transactionMonth}/{tx.transactionYear}</TableCell>
                        <TableCell>₹{tx.amount}</TableCell>
                        <TableCell>₹{tx.penaltyAmount}</TableCell>
                        <TableCell>{getStatusChip(tx.status)}</TableCell>
                      </TableRow>
                    ))}

                    {transactions.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          No transactions found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Paper>
            )}
          </>
        )}
      </Box>

      {/* CREATE RD MODAL */}
      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 450 }}>
          <Paper elevation={0} sx={{ ...cardStyle, p: 4 }}>
            <Typography variant="h6" fontWeight="bold">Create RD Account</Typography>

            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}><TextField name="address" label="Address" fullWidth size="small" onChange={handleChange} /></Grid>
              <Grid item xs={6}><TextField name="mobile" label="Mobile" fullWidth size="small" onChange={handleChange} /></Grid>
              <Grid item xs={6}><TextField name="dob" type="date" label="DOB" fullWidth size="small" InputLabelProps={{ shrink: true }} onChange={handleChange} /></Grid>
              <Grid item xs={6}><TextField name="gender" label="Gender" fullWidth size="small" onChange={handleChange} /></Grid>
              <Grid item xs={6}><TextField name="occupation" label="Occupation" fullWidth size="small" onChange={handleChange} /></Grid>
              <Grid item xs={12}><TextField name="panNo" label="PAN" fullWidth size="small" onChange={handleChange} /></Grid>
              <Grid item xs={6}><TextField name="rdAmount" label="Monthly Amount" fullWidth size="small" onChange={handleChange} /></Grid>
            </Grid>

            <Button variant="contained" fullWidth sx={{ ...primaryButtonStyle, mt: 3 }} onClick={handleCreateRD}>
              Submit
            </Button>
          </Paper>
        </Box>
      </Modal>

      {/* --- NOTIFICATION & DIALOGS --- */}

      {/* 1. PAYOUT DIALOG */}
      <Dialog
        open={payoutDialogOpen}
        onClose={() => setPayoutDialogOpen(false)}
        PaperProps={{ sx: { borderRadius: 3, p: 2, minWidth: 350 } }}
      >
        <DialogTitle sx={{ fontWeight: "bold", color: NAVY_BLUE, pb: 1 }}>
          Expected Payout Calculation
        </DialogTitle>
        <DialogContent>
          {payoutData && (
            <Box sx={{ mt: 1 }}>
              <Typography variant="body1" sx={{ mb: 1.5 }}>
                <strong>Closure Type:</strong> <Chip label={payoutData.closureType} size="small" sx={{ ml: 1, fontWeight: "bold" }} />
              </Typography>
              <Box sx={{ p: 2, bgcolor: "#f4f7f9", borderRadius: 2, textAlign: "center" }}>
                <Typography variant="caption" fontWeight="bold" color="text.secondary">
                  ESTIMATED TOTAL PAYOUT
                </Typography>
                <Typography variant="h4" fontWeight="bold" sx={{ color: "#2e7d32", mt: 0.5 }}>
                  ₹{payoutData.payoutAmount}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3, textAlign: 'center' }}>
                *This is an estimate. No changes have been made to your active account.
              </Typography>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ flexDirection: "column", gap: 1.5, pb: 2, px: 3 }}>
          <Button
            onClick={() => setPayoutDialogOpen(false)}
            variant="outlined"
            sx={{ width: "100%", fontWeight: "bold", margin: "0 !important" }}
          >
            Done
          </Button>

          <Button
            onClick={handleConfirmMaturityPayout}
            variant="contained"
            sx={{ ...primaryButtonStyle, width: "100%", fontWeight: "bold", margin: "0 !important" }}
          >
            Get Maturity Payout Now
          </Button>
        </DialogActions>
      </Dialog>

      {/* 2. ACCOUNT CLOSURE CONFIRM */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: "bold", color: NAVY_BLUE }}>
          Close RD Account?
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently close this account? This action cannot be undone and your final payout will be calculated immediately.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setConfirmOpen(false)} sx={{ color: "text.secondary", fontWeight: "bold" }}>
            Cancel
          </Button>
          <Button onClick={confirmCloseAccount} variant="contained" color="error" sx={{ fontWeight: "bold", borderRadius: 2, boxShadow: "none" }}>
            Yes, Close Account
          </Button>
        </DialogActions>
      </Dialog>

      {/* 3. SNACKBAR */}
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={5000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity} 
          variant="filled"
          sx={{ width: '100%', borderRadius: 2, fontWeight: "bold" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

    </Box>
  );
}