
import { Box, Typography } from "@mui/material";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import DescriptionIcon from "@mui/icons-material/Description";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

import axios from 'axios';
import { useState,useEffect } from 'react';

const CardItem = ({ value, label, footer, color, icon }) => {

return (
    <Box
      sx={{
        width: 260,
        borderRadius: "16px",
        backgroundColor: "#fff",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        overflow: "hidden",
      }}
    >
      {/* Top Section */}
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: "28px",
              fontWeight: 700,
              color: color,
            }}
          >
            {value}
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              color: "#666",
              mt: 0.5,
            }}
          >
            {label}
          </Typography>
        </Box>

        <Box sx={{ color }}>
          {icon}
        </Box>
      </Box>

      {/* Bottom Strip */}
      <Box
        sx={{
          backgroundColor: color,
          color: "#000000",
          px: 3,
          py: 1.5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "14px",
        }}
      >
        <Typography>{footer}</Typography>
        <Typography sx={{ fontWeight: 700 }}>↗</Typography>
      </Box>
    </Box>
  );
};

export default function Test() {
  const [data,setData]=useState([])
  const [ttl,setTtl]=useState(0)
  const [cci,setCci]=useState(0)
  const [ccf,setCcf]=useState(0)
  const [dd,setDd]=useState(0)



  let Api = () =>  {
    axios
      .get("https://api.rootnet.in/covid19-in/stats/latest")
      .then(res => {
        
        console.log(res.data);
        console.log(res.data.data.summary)
        setData(res.data.data.regional)
        setTtl(res.data.data.summary.total)
        setCci(res.data.data.summary.confirmedCasesIndian)
        setCcf(res.data.data.summary.confirmedCasesForeign)
        setDd(res.data.data.summary.deaths)
      })
      .catch(err => {
        console.error(err);
      });
  }


  useEffect(()=>{
  Api()
} ,[])

  return (
    
    <>
       <Box
      sx={{
        display: "flex",
        gap: 3,
        flexWrap: "wrap",
      }}
    >
        <CardItem
          value={ttl}
          label="Total Case"
          footer="+4% from last week"
          color="#F4B400"
          icon={<AttachMoneyIcon fontSize="large" />} />

        <CardItem
          value={cci}
          label="ConfirmedCasesIndian"
          footer="+8% from last week"
          color="#E53935"
          icon={<TaskAltIcon fontSize="large" />} />

        <CardItem
          value={ccf}
          label="ConfirmedCasesForeign"
          footer="+12% from last week"
          color="#1E8E3E"
          icon={<DescriptionIcon fontSize="large" />} />

        <CardItem
          value={dd}
          label="Deaths"
          footer="+2% from last week"
          color="#1A73E8"
          icon={<ThumbUpAltIcon fontSize="large" />} />
      </Box>
      
     
     
     
      <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>loc</TableCell>
            <TableCell align="right">confirmedCasesIndian</TableCell>
            <TableCell align="right">confirmedCasesForeign</TableCell>
            <TableCell align="right">Deaths</TableCell>
            <TableCell align="right">Recovered</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((data) => (
            <TableRow
              key={data.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {data.loc}
              </TableCell>
              <TableCell align="right">{data.confirmedCasesIndian}</TableCell>
              <TableCell align="right">{data.confirmedCasesForeign}</TableCell>
              <TableCell align="right">{data.deaths}</TableCell>
              <TableCell align="right">{data.recovered}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
      
      
      </>
  );
}
