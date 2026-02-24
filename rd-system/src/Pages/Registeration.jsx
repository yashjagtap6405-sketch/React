import { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  Paper,
  InputAdornment,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider
} from "@mui/material";
import {
  Shield,
  CreditCardOutlined,
  BadgeOutlined,
  PersonOutline,
  LocationOnOutlined
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Registration() {
  const navigate = useNavigate();

  // Form State
  const [form, setForm] = useState({
    adharno: "",
    acno: "",
    fullname: "",
    city: "",
    termsAccepted: false
  });

  // Dialog State
  const [openTerms, setOpenTerms] = useState(false);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.termsAccepted) {
      alert("You must accept Terms & Conditions");
      return;
    }

    const res = await fetch("http://localhost:8080/api/user/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      alert("Registered successfully");
      navigate("/");
    } else {
      const msg = await res.text();
      alert(msg || "Registration failed");
    }
  };

  // Handlers for the Dialog
  const handleOpenTerms = (e) => {
    e.preventDefault(); 
    setOpenTerms(true);
  };

  const handleCloseTerms = () => {
    setOpenTerms(false);
  };

  const handleAcceptTermsInsideModal = () => {
    setForm((prev) => ({ ...prev, termsAccepted: true }));
    setOpenTerms(false);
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
        <Paper elevation={3} sx={{ p: 5, width: "100%", maxWidth: 500, borderRadius: 3, mx: 2 }}>
          <Typography variant="h4" textAlign="center" fontWeight="bold" gutterBottom sx={{ color: "#1A1A1A" }}>
            Sign up to RD Account
          </Typography>
          <Typography variant="body2" textAlign="center" color="text.secondary" mb={4}>
            Enter your details to create an RD account
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            
            {/* Aadhaar Input */}
            <Box mb={2}>
              <Typography variant="body2" color="text.primary" mb={1}>Aadhaar Number *</Typography>
              <TextField
                fullWidth
                placeholder="12-digit UIDAI Number"
                name="adharno"
                value={form.adharno}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeOutlined sx={{ color: "#888", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  sx: { borderRadius: 2 }
                }}
              />
            </Box>

            {/* Account Number Input */}
            <Box mb={2}>
              <Typography variant="body2" color="text.primary" mb={1}>Account Number *</Typography>
              <TextField
                fullWidth
                placeholder="Enter your RD account number"
                name="acno"
                value={form.acno}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CreditCardOutlined sx={{ color: "#888", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  sx: { borderRadius: 2 }
                }}
              />
            </Box>

            {/* Full Name Input */}
            <Box mb={2}>
              <Typography variant="body2" color="text.primary" mb={1}>Full Name *</Typography>
              <TextField
                fullWidth
                placeholder="Enter full legal name"
                name="fullname"
                value={form.fullname}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutline sx={{ color: "#888", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  sx: { borderRadius: 2 }
                }}
              />
            </Box>

            {/* City Input */}
            <Box mb={3}>
              <Typography variant="body2" color="text.primary" mb={1}>City *</Typography>
              <TextField
                fullWidth
                placeholder="Primary city of residence"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOnOutlined sx={{ color: "#888", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  sx: { borderRadius: 2 }
                }}
              />
            </Box>

            {/* Terms Checkbox Area */}
            <Box sx={{ bgcolor: "#F8F9FA", p: 2, borderRadius: 2, mb: 3, border: "1px solid #EAEAEA" }}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="termsAccepted"
                    checked={form.termsAccepted}
                    onChange={handleChange}
                    sx={{ color: "#2A628F", '&.Mui-checked': { color: "#2A628F" } }}
                  />
                }
                label={
                  <Typography variant="body2" color="text.secondary">
                    I accept the{" "}
                    <Link 
                      component="button" 
                      type="button" 
                      onClick={handleOpenTerms} 
                      sx={{ color: "#2A628F", fontWeight: 'bold' }}
                    >
                      Terms & Conditions
                    </Link>{" "}
                    of RD Account services.
                  </Typography>
                }
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={!form.termsAccepted}
              sx={{
                py: 1.5,
                bgcolor: form.termsAccepted ? "#2A628F" : "#A6B8C7",
                fontSize: "1rem",
                fontWeight: "bold",
                borderRadius: 2,
                mb: 3,
                "&:hover": { bgcolor: "#1A4A6E" }
              }}
            >
              REGISTER
            </Button>

            <Typography textAlign="center">
              <Link 
                component="button" 
                type="button" 
                onClick={() => navigate("/")} 
                underline="none" 
                sx={{ color: "#2A628F", fontWeight: 600, fontSize: "0.85rem", letterSpacing: 0.5 }}
              >
                ALREADY HAVE AN ACCOUNT? LOGIN HERE
              </Link>
            </Typography>
          </Box>
        </Paper>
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

      {/* TERMS & CONDITIONS MODAL */}
      <Dialog 
        open={openTerms} 
        onClose={handleCloseTerms} 
        maxWidth="md" 
        fullWidth
        scroll="paper"
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', color: '#1A3A5A' }}>
          नियम व अटी / Terms & Conditions
        </DialogTitle>
        <DialogContent dividers sx={{ py: 3 }}>
          
          {/* Marathi Section */}
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#2A628F' }}>
            मराठी
          </Typography>
          <Typography variant="body1" paragraph>
            १) R.D. ची रक्कम ही पूर्ण बारा महिने ठेवावी लागेल.
          </Typography>
          <Typography variant="body1" paragraph>
            २) R.D. ची रक्कम दिलेल्या दर महिन्याच्या तारखेला भरणे बंधनकारक आहे. तारीख चुकल्यास पन्नास रुपये दिवसाप्रमाणे वाढत जातील.
          </Typography>
          <Typography variant="body1" paragraph>
            ३) सुरु केलेले R.D. चे खाते मध्येच बंद करता येणार नाही. बंद केल्यास जमा असलेली रक्कम बारा महिने कालावधी (५०%) पन्नास टक्के कमी करुन मिळेल.
          </Typography>
          <Typography variant="body1" paragraph>
            ४) आपल्या संस्थेच्या माध्यमातून मिळणारे कर्ज हे फक्त R.D. धारकांनाच मिळेल व R.D. खाते सहा महिने जुने व चालु असावे.
          </Typography>
          <Typography variant="body1" paragraph>
            ५) कर्ज घेण्यासाठी दोन जामिनदार हे R.D. धारकाचे असावे.
          </Typography>
          <Box sx={{ pl: 4, mb: 2 }}>
            <Typography variant="body2">• R.D. रक्कम १००० - कर्ज रक्कम १०,०००</Typography>
            <Typography variant="body2">• R.D. रक्कम २००० - कर्ज रक्कम २०,०००</Typography>
            <Typography variant="body2">• R.D. रक्कम ३००० - कर्ज रक्कम ३० ते ५०,०००</Typography>
          </Box>
          <Typography variant="body1" sx={{ fontWeight: 'bold', fontStyle: 'italic', mb: 4 }}>
            मी सही करणार, मला वरील नियम व अटी मान्य आहे. मला ही योजना करण्यास कोणीही जबरदस्ती व आग्रह केलेला नाही. मी माझ्या स्वेच्छेने ही योजना करत आहे.
          </Typography>

          <Divider sx={{ my: 3 }} />

          {/* English Section */}
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#2A628F' }}>
            English
          </Typography>
          <Typography variant="body1" paragraph>
            1) The R.D. amount must be kept for a full twelve months.
          </Typography>
          <Typography variant="body1" paragraph>
            2) It is mandatory to pay the R.D. amount on the designated date every month. If the date is missed, a penalty of 50 rupees per day will be added.
          </Typography>
          <Typography variant="body1" paragraph>
            3) An active R.D. account cannot be closed prematurely. If closed, only 50% of the deposited amount will be refunded for the twelve-month period.
          </Typography>
          <Typography variant="body1" paragraph>
            4) Loans provided through our institution will exclusively be available to R.D. holders. The R.D. account must be active and at least six months old.
          </Typography>
          <Typography variant="body1" paragraph>
            5) To avail of a loan, two guarantors must also be R.D. account holders.
          </Typography>
          <Box sx={{ pl: 4, mb: 2 }}>
            <Typography variant="body2">• R.D. Amount 1000 - Loan Amount 10,000</Typography>
            <Typography variant="body2">• R.D. Amount 2000 - Loan Amount 20,000</Typography>
            <Typography variant="body2">• R.D. Amount 3000 - Loan Amount 30,000 to 50,000</Typography>
          </Box>
          <Typography variant="body1" sx={{ fontWeight: 'bold', fontStyle: 'italic' }}>
            I, the undersigned, accept the above rules and conditions. No one has forced or pressured me to join this scheme. I am participating in this scheme voluntarily.
          </Typography>

        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseTerms} sx={{ color: '#888', fontWeight: 'bold' }}>
            Cancel
          </Button>
          <Button 
            onClick={handleAcceptTermsInsideModal} 
            variant="contained" 
            sx={{ bgcolor: "#2A628F", "&:hover": { bgcolor: "#1A4A6E" } }}
          >
            Accept Terms
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}