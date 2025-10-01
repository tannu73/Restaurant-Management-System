import { useState,useEffect } from "react";
import { Grid,TextField,Button, Select,FormHelperText,FormControl,FormControlLabel,FormLabel,InputLabel,MenuItem } from "@mui/material";
import { makeStyles } from '@mui/styles';
import Swal from 'sweetalert2';
import Heading from "../../components/heading/Heading";
import {serverURL, getdata, postdata } from "../../services/FetchNodeServices";


const useStyles = makeStyles({
    root: {
      width:"auto",
      height:"100vh",
      background:'#dfe4ea',
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
      
    },
    box: {
      width:"65%",
      height:"auto",
      borderRadius:10,
      background:'#fff',
      padding:15
      
    },
    center:{
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
    }
    
  });


  export default function WaiterTableInterface()
  {
      var classes=useStyles()
      var admin=JSON.parse(localStorage.getItem('ADMIN'))
      const[waiters,setWaiters]=useState([]);
      const[tables,setTables]=useState([]);
      const[floor,setFloor]=useState([]);
      const[floorNo,setFloorNo]=useState('');
      const[restaurantId,setRestaurantId]=useState('');
      const[waiterId,setWaiterId]=useState('');
      const[tableNoId,setTableNoId]=useState('');
      const[currentDate,setCurrentDate]=useState('');
      const[waiterTableError,setWaiterTableError]=useState('');


      const handleReset=()=>{
        setWaiterId('-Select Waiter-');
        setTableNoId('-Select Table Number Id-');
        setCurrentDate('');
      }


      const handleError=(error,input,message)=>{
        setWaiterTableError(prevState=>({...prevState,[input]:{'error':error,'message':message}}));
      }



      const validation=()=>
    {
      var submitRecord=true
      if(!restaurantId)
      {
        handleError(true,'restaurantId',"Please Input Restaurant Id")
        submitRecord=false
      }

      if(!waiterId)
      {
        handleError(true,'waiterId',"Please Select Waiter Name")
        submitRecord=false
      }


      if(!floorNo)
      {
        handleError(true,'floorNo',"Please Select Floor")
        submitRecord=false
      }


      if(!tableNoId)
      {
        handleError(true,'tableNoId',"Please Input Table Number")
        submitRecord=false
      }

      if(!currentDate)
      {
        handleError(true,'currentDate',"Please Input Correct Date")
        submitRecord=false
      }

      return submitRecord
  }

  const fetchAllWaiterTable=async()=>{
    var result=await postdata('waiter/fetch_all_waiter',{restaurantid:admin.restaurantid})
    setWaiters(result.data)

    }

  const fetchAllTables=async(fn)=>{
        var result=await postdata('tablebooking/fetch_all_table_by_floor',{restaurantid:admin.restaurantid,floor:fn})
        setTables(result.data)
    
        }

   const fetchAllFloor=async()=>{
          var result=await postdata('tablebooking/fetch_all_floor',{restaurantid:admin.restaurantid})
          setFloor(result.data)
      
          }

    useEffect(function(){
        fetchAllWaiterTable()
        fetchAllTables()
        fetchAllFloor()
        setRestaurantId(admin.restaurantid)
  
      },[])



      const fillWaiterTable=()=>{
        return waiters.map((item)=>{
          return <MenuItem value={item.waiterid} >{item.waitername}</MenuItem>
        })
      }
       
      const fillTables=()=>{
        return tables.map((item)=>{
          return <MenuItem value={item.tableid} >{item.tableno}</MenuItem>
        })
      }

      const fillFloor=()=>{
        return floor.map((item)=>{
        return <MenuItem value={item.floor} >{item.floor}</MenuItem>
        })
      }

      const handleWaiterChange=(event)=>{
        setWaiterId(event.target.value)
      }

      const handleTableChange=(event)=>{
        setTableNoId(event.target.value)
      }


  const handleSubmit=async()=>{
    var error=validation()
    if(error)
    { 
    var formdata=new FormData()
    formdata.append('restaurantid',restaurantId)
    formdata.append('waiterid',waiterId)
    formdata.append('tableid',tableNoId)
    formdata.append('currentdate',currentDate)

    var result=await postdata('waitertable/waitertable_submit',formdata)
    if(result.status)
  {
    Swal.fire({
      icon: 'success',
      title: 'Waiter Table Registration',
      text: result.message, 
    })
  }

  else
  {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: result.message,
    })
  }

    }
     
  }


  const handleFloorChange=(event)=>
  {
    setFloorNo(event.target.value)
    fetchAllTables(event.target.value)
  }


  return(<div className={classes.root}>
    <div className={classes.box}>

    <Grid container spacing={2}>
    <Grid item xs={12}>
    <Heading title={"Waiter Table Registeration"} myroute={'/admindashboard/displayallwaitertable'}/>
    </Grid>
    <Grid item xs={6}>
    <TextField disabled value={restaurantId} label="Restaurant Id" fullWidth/>
    </Grid>
    <Grid item xs={6}>
    <TextField onChange={(event)=>setCurrentDate(event.target.value)}
    onFocus={()=>handleError(false,'currentDate','')}
    error={waiterTableError?.currentDate?.error}
    helperText={waiterTableError?.currentDate?.message}
    label=" Current Date" value={currentDate} fullWidth/>
    </Grid>
    <Grid item xs={6}>
    <FormControl fullWidth>
    <InputLabel>Floor Number</InputLabel> 
    <Select onChange={(event)=>handleFloorChange(event)}
     onFocus={()=>handleError(false,'floor','')}
     error={waiterTableError?.floorNo?.error}
     helperText={waiterTableError?.floorNo?.message}
     value={floorNo}
     label="Floor Number">
    <MenuItem>-Select Floor-</MenuItem>
    {fillFloor()}
    </Select>
    <FormHelperText error>{waiterTableError?.floorNo?.message}</FormHelperText>
    </FormControl>
    </Grid>
    <Grid item xs={6}>
    <FormControl fullWidth>
    <InputLabel>Table Number</InputLabel> 
    <Select onChange={handleTableChange}
     onFocus={()=>handleError(false,'tableNoId','')}
     error={waiterTableError?.tableNoId?.error}
     helperText={waiterTableError?.tableNoId?.message}
     value={tableNoId}
     label="Table Number">
    <MenuItem>-Select Table Number-</MenuItem>
    {fillTables()}
    </Select>
    <FormHelperText error>{waiterTableError?.tableNoId?.message}</FormHelperText>
    </FormControl>
    </Grid>
    <Grid item xs={12}>
    <FormControl fullWidth>
    <InputLabel>Waiter Name</InputLabel> 
    <Select onChange={handleWaiterChange}
     onFocus={()=>handleError(false,'waiterId','')}
     error={waiterTableError?.waiterId?.error}
     helperText={waiterTableError?.waiterId?.message}
     value={waiterId}
     label="Waiter Name">
    <MenuItem>-Select Waiter-</MenuItem>
    {fillWaiterTable()}
    </Select>
    <FormHelperText error>{waiterTableError?.waiterId?.message}</FormHelperText>
    </FormControl>
    </Grid>
     <Grid item xs={6}>
    <Button onClick={handleSubmit} variant="contained" fullWidth >Submit</Button>
    </Grid>
    <Grid item xs={6}>
    <Button onClick={handleReset} variant="contained" fullWidth>Reset</Button>
    </Grid>




    </Grid>



    </div>
</div>)

}
