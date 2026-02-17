import React, { useEffect, useState } from 'react';
import StudentService from '../services/StudentService';
import { 
    Table, TableBody, TableCell, TableContainer, 
    TableHead, TableRow, Paper, Typography, IconButton 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete'; // Import the Icon

 export default function StudentList({ refreshSignal }) {
    const [students, setStudents] = useState([]);

    // Helper to fetch data
    const fetchStudents = () => {
        StudentService.getAllStudents()
            .then(res => setStudents(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchStudents();
    }, [refreshSignal]);

    // Handle Delete
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            StudentService.deleteStudent(id)
                .then(() => {
                    alert("Student Deleted!");
                    fetchStudents(); // Refresh list after delete
                })
                .catch(err => console.log(err));
        }
    };

    return (
        <TableContainer component={Paper} sx={{ mt: 3, p: 2 }}>
            <Typography variant="h6" color="primary" gutterBottom>
                Enquiry Database
            </Typography>
            <Table>
                <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                    <TableRow>
                        <TableCell><strong>ID</strong></TableCell>
                        <TableCell><strong>Name</strong></TableCell>
                        <TableCell><strong>Course</strong></TableCell>
                        <TableCell><strong>Fees</strong></TableCell>
                        <TableCell align="center"><strong>Actions</strong></TableCell> {/* New Column */}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {students && students.map((stud) => (
                        <TableRow key={stud.stud_id}>
                            <TableCell>{stud.stud_id}</TableCell>
                            <TableCell>{stud.full_name}</TableCell>
                            <TableCell>{stud.course ? stud.course.course_name : <em style={{ color: 'red' }}>Not Assigned</em>}</TableCell>
                            <TableCell>{stud.course ? `₹${stud.course.fee}` : '-'}</TableCell>

                            {/* Delete Button Cell */}
                            <TableCell align="center">
                                <IconButton color="error" onClick={() => handleDelete(stud.stud_id)}>
                                    <DeleteIcon />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

 