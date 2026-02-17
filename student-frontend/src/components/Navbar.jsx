
import { AppBar, Toolbar, Typography } from '@mui/material';

export default function Navbar() {
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    🎓 Student Enquiry System
                </Typography>
            </Toolbar>
        </AppBar>
    );
}

