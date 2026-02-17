import React, { useState, useEffect } from 'react';
import StudentService from '../services/StudentService';
import { 
    TextField, Button, Paper, Typography, 
    MenuItem, Select, InputLabel, FormControl, Box 
} from '@mui/material';

 export default function AddStudent({ onStudentAdded }) {
    const [courses, setCourses] = useState([]);
    const [student, setStudent] = useState({
        full_name: '',
        email: '',
        mobile_number: '',
        course: { course_id: '' } // Nested object match for Backend
    });

    // Load courses for dropdown
    useEffect(() => {
        StudentService.getAllCourses()
            .then(res => setCourses(res.data))
            .catch(err => console.error(err));
    }, []);

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleCourseChange = (e) => {
        setStudent({ ...student, course: { course_id: e.target.value } });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        StudentService.saveStudent(student).then(() => {
            onStudentAdded(); // Trigger refresh in parent
            setStudent({
                full_name: '', email: '', mobile_number: '',
                course: { course_id: '' }
            });
        });
    };

    return (
        <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">
                Add New Enquiry
            </Typography>
            <form onSubmit={handleSubmit}>
                <TextField fullWidth label="Full Name" name="full_name" value={student.full_name} onChange={handleChange} margin="dense" required />
                <TextField fullWidth label="Email" name="email" value={student.email} onChange={handleChange} margin="dense" required />
                <TextField fullWidth label="Mobile" name="mobile_number" value={student.mobile_number} onChange={handleChange} margin="dense" required />

                <FormControl fullWidth margin="dense">
                    <InputLabel>Select Course</InputLabel>
                    <Select value={student.course.course_id} label="Select Course" onChange={handleCourseChange} required>
                        {courses.map(c => (
                            <MenuItem key={c.course_id} value={c.course_id}>
                                {c.course_name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Button variant="contained" type="submit" fullWidth sx={{ mt: 2 }}>
                    Submit
                </Button>
            </form>
        </Paper>
    );
}

