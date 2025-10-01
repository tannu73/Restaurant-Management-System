import {useState,useEffect} from 'react'
import { makeStyles } from '@mui/styles';
import MaterialTable from "@material-table/core"
import { serverURL,postdata, getData } from "../../services/FetchNodeServices";
import { useNavigate } from "react-router-dom";
import { Button, Grid } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";


const useStyles = makeStyles({
   rootdisplay: {
     width:"auto",
     height:"100vh",
     background:'#dfe4ea',
     flexDirection:'column',
     display:'flex',
     justifyContent:'center',
     alignItems:'center'
     
   },
   boxdisplay: {
     width:"80%",
     height:"auto",
     borderRadius:10,
     background:'#fff',
     padding:15,
     marginBlock:'20px'
     
   },
   center:{
       display:'flex',
       justifyContent:'center',
       alignItems:'center'
     }
     
     
   });

export default function AllSales()
{ const classes = useStyles();
  const admin=JSON.parse(localStorage.getItem('ADMIN'));
  const navigate = useNavigate();

  const getCurrentDate=()=>{
    const date=new Date();
    const cd=date.getFullYear()+"-"+(date.getMonth()+1)+"-"+date.getDate();
    return cd; 
  }
  const [listBill,setListBill]=useState([]);
  const [totalAmount,setTotalAmount]=useState(0);
  const [fromDate,setFromDate]=useState(getCurrentDate());
  const [tillDate,setTillDate]=useState(getCurrentDate());

  const fetchTotalAmount=async()=>{
    const result=await postdata('billing/fetch_total',{fromdate:fromDate,tilldate:(tillDate || getCurrentDate())})
    setTotalAmount(result.data)
  };

  const handleSearch=()=>{
    fetchTotalAmount()
    fetchFilteredbill()

  } 

  const fetchFilteredbill=async()=>{
    const result=await postdata('billing/fetch_filtered_bill',{fromdate:fromDate,tilldate:(tillDate || getCurrentDate())})
    setListBill(result.data);
  };

  

  const handleTillDate=(event)=>{
    console.log("date...",event);
    const m=String(Number(event.$M)+1);
    const d=String(event.$D);
    const y=String(event.$y);
    setTillDate(y+"-"+m+"-"+d); 
  }

  const handleFromDate=(event)=>{
    console.log("date...",event);
    const m=String(Number(event.$M)+1);
    const d=String(event.$D);
    const y=String(event.$y);
    setFromDate(y+"-"+m+"-"+d);
  }
 
  useEffect(function(){
    fetchTotalAmount()
    fetchFilteredbill()
  },[]);

  function displayAll() {
    return (
      <MaterialTable
        title="All Sales"
        columns={[
          { title: 'Bill No', field: 'billno' },
          { title: 'Bill Date', render:rowData=><><div>{rowData.billdate}</div>{rowData.billtime}</>},
          { title: 'Customer Name', render:rowData=><><div>{rowData.customername}</div>{rowData.mobileno}</>},
          { title: 'Table No', field: 'tableno' },
          { title: 'Server', field: 'server' },
          { title: 'Amount',render:rowData=><><div> &#8377;{rowData.totalamount}</div></> },   
        ]}
        data={listBill}  
        options={{
          paging:true,
          pageSize:3,       // make initial page size
          emptyRowsWhenPaging: false,   // To avoid of having empty rows
          pageSizeOptions:[3,5,7],    // rows selection options
        }}      
        
      />
    )
  }

  return(
   <div className={classes.rootdisplay}>
   <div className={classes.boxdisplay}>
   <Grid container spacing={3} style={{display:'flex',alignItems:'center'}}>
   <Grid item xs={3} style={{display:'flex',alignItems:'center',flexDirection:'column',fontFamily:'Kanit',fontSize:18,fontWeight:'bold'}}>
   <div>
     Total Sales
   </div>
   <div style={{fontSize:24}}>  
    &#8377;{typeof totalAmount.totalbill=== 'number'? parseFloat(totalAmount.totalbill).toFixed(2):'0.00' }
   </div>
   
   </Grid>
   <Grid item xs={3}>
   <LocalizationProvider dateAdapter={AdapterDayjs}>
   <DemoContainer components={['DatePicker', 'DatePicker']}>
   <DatePicker
    label="From Date"
    format="DD-MM-YYYY"
    defaultValue={dayjs(getCurrentDate())}
    onChange={handleFromDate}
   />
   </DemoContainer>
   </LocalizationProvider>
   </Grid>
   <Grid item xs={3}>
   <LocalizationProvider dateAdapter={AdapterDayjs}>
   <DemoContainer components={['DatePicker', 'DatePicker']}>
   <DatePicker
    label="Till Date"
    format="DD-MM-YYYY"
    defaultValue={dayjs(getCurrentDate())}
    onChange={handleTillDate}
   />
   </DemoContainer>
   </LocalizationProvider>
   </Grid>
   <Grid item xs={3}>
   <Button variant="contained" fullWidth onClick={handleSearch}>
    Search Bill
   </Button>
   </Grid>

   </Grid>
   </div>
   <div className={classes.boxdisplay}>
    {displayAll()}
   </div>
   </div>
)

}