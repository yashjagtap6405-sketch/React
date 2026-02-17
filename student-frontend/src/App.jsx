import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import { Container, Grid } from '@mui/material';


export default function App() {
  const [refresh, setRefresh] = useState(false);

  const handleRefresh = () => {
      setRefresh(!refresh);
  };

  return (
    <div>
      <Navbar />
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
             <AddStudent onStudentAdded={handleRefresh} />
          </Grid>
          <Grid item xs={12} md={8}>
             <StudentList refreshSignal={refresh} />
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}

