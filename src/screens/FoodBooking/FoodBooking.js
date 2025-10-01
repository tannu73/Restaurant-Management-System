import { useState,useEffect } from "react"
import { Grid, TextField, FormControl,Select,InputLabel,MenuItem } from "@mui/material"
import { makeStyles } from "@mui/styles"
import { getdata,postdata } from "../../services/FetchNodeServices";
import TableComponent from "../../components/TableComponent/TableComponent";
import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";
import TableCart from "../../components/TableCart/TableCart";
import { serverURL } from "../../services/FetchNodeServices";



const useStyles = makeStyles({
    root: {
      width:"auto",
      height:"84vh",
      background:'#dfe4ea',
      display:'flex',
      justifyContent:'center',
      alignItems:'center',
      flexDirection:'column',
      padding:10,
      
    },
    box: {
      width:"90%",
      height:"auto",
      borderRadius:10,
      background:'#fff',
      padding:15,
      marginBottom:10,
      
    },
    tablebox:{
      width:"80%",
      height:"auto",
      borderRadius:10,
      background:"#fff",
      padding:15,
    },
    
    center:{
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
    }
    
  });



export default function FoodBooking(props)
{   var classes=useStyles()
    var admin=JSON.parse(localStorage.getItem('ADMIN'))
    const [currentDate,setCurrentDate]=useState('');
    const [waiters,setWaiters]=useState([]);
    const [waiterId,setWaiterId]=useState('');
    const [waiterName,setWaiterName]=useState('');
    const [floorNo,setFloorNo]=useState('')
    const [tableNo,setTableNo]=useState('')
    const [refresh,setRefresh]=useState(false)
   
    const getCurrentDate=()=>
    {
        var date = new Date()
        var cd = date.getFullYear()+"/"+(date.getMonth()+1)+"/"+date.getDate()
        return cd
    }

    const getCurrentTime=()=>
    {
        var time = new Date()
        var ct = time.getHours()+":"+time.getMinutes()
        return ct
    }


    const fetchAllWaiter=async()=>{
        var result=await postdata('waiter/fetch_all_waiter',{restaurantid:admin.restaurantid})
        setWaiters(result.data)
    
        }


    useEffect(function(){
     setCurrentDate(getCurrentDate()+" "+getCurrentTime())
     fetchAllWaiter()

    },[])


    const fillWaiterTable=()=>{
        return waiters.map((item)=>{
        return <MenuItem value={item.waiterid} >{item.waitername}</MenuItem>
        })
      }

    const handleWaiter=(event,value)=>{
    //console.log("vvvvalue",value.props.children)
      setWaiterName(value.props.children)
      setWaiterId(event.target.value)
    }


    return(<div className={classes.root}>
    <div className={classes.box}>
    <Grid container spacing={3}>
    <Grid item xs={4}>
    <TextField label="Current Date" value={currentDate}/>
    </Grid>
    <Grid item xs={4} >
    <FormControl fullWidth>
    <InputLabel>Waiter Name</InputLabel> 
    <Select onChange={handleWaiter}
     value={waiterId}
     label="Waiter">
    <MenuItem>-Select Waiter-</MenuItem>
    {fillWaiterTable()}
    </Select>
    </FormControl>
    </Grid>
    <Grid item xs={4} style={{color:'#273c75',textAlign:'right',fontFamily:'kanit',fontWeight:'bold',fontSize:36}}>
     {floorNo} {tableNo.length!=0?<>Table {tableNo}</>:<></>}

    </Grid>
    </Grid>
    </div>

    <div className={classes.box}>
    <Grid container spacing={1}>
    <Grid item xs={3}>
    <CategoryComponent floorNo={floorNo} tableNo={tableNo}  refresh={refresh} setRefresh={setRefresh}/>
    </Grid>
    <Grid item xs={4}>
    <TableComponent floorNo={floorNo} tableNo={tableNo} setFloorNo={setFloorNo} setTableNo={setTableNo}/>
    </Grid>
    <Grid item xs={5}>
    <TableCart waiterName={waiterName} tableNo={`#${floorNo}${tableNo}`} refresh={refresh} setRefresh={setRefresh}/>
    </Grid>
    </Grid>
    </div>
    
    </div>)
}