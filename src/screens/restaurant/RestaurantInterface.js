import { useState,useEffect } from "react";
import {Avatar, Grid,TextField,Button,Select,FormHelperText } from "@mui/material";
import { makeStyles } from '@mui/styles';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import UploadFile from '@mui/icons-material/UploadFile';
import Swal from 'sweetalert2';
import Heading from "../../components/heading/Heading";
import {serverURL,getdata,postdata } from "../../services/FetchNodeServices";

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
    width:"80%",
    height:"auto",
    borderRadius:10,
    background:'#fff',
    padding:15,
    marginBottom:50,
    
  },
  center:{
    display:'flex',
    justifyContent:'center',
    alignItems:'center'
  }
  
});


export default function RestaurantInterface()
{   var classes=useStyles()
    const [states,setStates]=useState([])
    const [cities,setCities]=useState([])
    const [stateid,setStateId]=useState('')
    const [cityid,setCityId]=useState('')
    const [restaurantName,setRestaurantName]=useState('')
    const [ownerName,setOwnerName]=useState('')
    const [phoneNumber,setPhoneNumber]=useState('')
    const [emailid,setEmailid]=useState('')
    const [address,setAddress]=useState('')
    const [mobileNumber,setMobileNumber]=useState('')
    const [url,setUrl]=useState('')
    const [fssai,setFssai]=useState('')
    const [gstNo,setGstNo]=useState('')
    const [gstType,setGstType]=useState('')
    const [fileFssai,setFileFssai]=useState({url:'',bytes:''})
    const [fileShopAct,setFileShopAct]=useState({url:'',bytes:''})
    const [fileLogo,setFileLogo]=useState({url:'',bytes:''})
    const [resError,setResError]=useState({})
    const[password,setPassword]=useState('')

    const handleReset=()=>{
      setRestaurantName('')
      setOwnerName('')
      setStateId('-Select State-')
      setCityId('-Select City-')
      setPhoneNumber('')
      setEmailid('')
      setAddress('')
      setMobileNumber('')
      setUrl('')
      setFssai('')
      setGstNo('')
      setGstType('')
      setFileFssai({url:'',bytes:''})
      setFileShopAct({url:'',bytes:''})
      setFileLogo({url:'',bytes:''})
    }
    
    const generatePassword=()=>
    {
        var pwd=parseInt((Math.random()*8999)+1000)
        return pwd
    }

    const handleError = (error,input,message)=>{
      setResError(prevState => ({...prevState,[input]:{'error':error,'message':message}}));
    }

    const validation=()=>
    {
      var submitRecord=true
      if(restaurantName.trim().length==0)
      {
        handleError(true,'restaurantName',"Please Input Restaurant Name")
        submitRecord=false
      }

      if(ownerName.trim().length==0)
      {
        handleError(true,'ownerName',"Please Input Owner Name")
        submitRecord=false
      }

      if(!mobileNumber || !(/^[0-9]{10}$/).test(mobileNumber))
      {
        handleError(true,'mobileNumber',"Please Input Correct Mobile Number")
        submitRecord=false
      }

      if(!emailid || !(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(emailid)))
      {
        handleError(true,'emailid',"Please Input Correct Email Address")
        submitRecord=false
      }

      if(address.trim().length==0)
      {
        handleError(true,'address',"Please Input Address")
        submitRecord=false
      }

      if(!stateid)
      {
        handleError(true,'stateid',"Please Select State")
        submitRecord=false
      }

      if(!cityid)
      {
        handleError(true,'cityid',"Please Select City")
        submitRecord=false
      }

      if(!fssai || !(/^[0-9]{14}$/).test(fssai))
      {
        handleError(true,'fssai',"Please Input Correct FSSAI Number")
        submitRecord=false
      }

      if(!gstNo || !(/^([0-9]{2}[a-zA-Z]{4}([a-zA-Z]{1}|[0-9]{1})[0-9]{4}[a-zA-Z]{1}([a-zA-Z]|[0-9]){3}){0,15}$/).test(gstNo))
      {
        handleError(true,'gstNo',"Please Input Correct GST Number")
        submitRecord=false
      }

      if(gstType.trim().length==0)
      {
        handleError(true,'gstType',"Please Select GST Type")
        submitRecord=false
      }

      if(!fileFssai.url)
      {
        handleError(true,'fileFssai',"Please Upload Fssai")
        submitRecord=false
      }

      if(!fileShopAct.url)
      {
        handleError(true,'fileShopAct',"Please Upload ShopAct")
        submitRecord=false
      }

      if(!fileLogo.url)
      {
        handleError(true,'fileLogo',"Please Upload Logo")
        submitRecord=false
      }

      return submitRecord

    }
    
    const fetchAllStates=async()=>{
    var result=await getdata('statecity/fetch_all_states')
    setStates(result.data)

    }

    useEffect(function(){
      fetchAllStates()

    },[])


    const fillState=()=>{
      return states.map((item)=>{
        return <MenuItem value={item.stateid} >{item.statename}</MenuItem>
      })
    }

    const fetchAllCities=async(stateid)=>{
      var body = {stateid:stateid}
      var result=await postdata('statecity/fetch_all_cities',body)
      setCities(result.data)
    }

    const fillCities=()=>{
        return cities.map((item)=>{
        return <MenuItem value={item.cityid}>{item.cityname}</MenuItem>
      })
    }

    const handleStateChange=(event)=>{
      setStateId(event.target.value)
      fetchAllCities(event.target.value)
    }

    const handleFssai=(event)=>{
      setFileFssai({url:URL.createObjectURL(event.target.files[0]),bytes:event.target.files[0]})

    }

    const handleShopAct=(event)=>{
      setFileShopAct({url:URL.createObjectURL(event.target.files[0]),bytes:event.target.files[0]})

    }

    const handleLogo=(event)=>{
      setFileLogo({url:URL.createObjectURL(event.target.files[0]),bytes:event.target.files[0]})

    }

    const handleSubmit=async()=>{
      var error=validation()
      if(error)
      {
      var formdata=new FormData()
      formdata.append('restaurantname',restaurantName)
      formdata.append('ownername',ownerName)
      formdata.append('phonenumber',phoneNumber)
      formdata.append('emailid',emailid)
      formdata.append('address',address)
      formdata.append('mobilenumber',mobileNumber)
      formdata.append('stateid',stateid)
      formdata.append('cityid',cityid)
      formdata.append('url',url)
      formdata.append('fssai',fssai)
      formdata.append('gstnumber',gstNo)
      formdata.append('gsttype',gstType)
      formdata.append('filefssai',fileFssai.bytes)
      formdata.append('fileshopact',fileShopAct.bytes)
      formdata.append('filelogo',fileLogo.bytes)
      formdata.append('password',generatePassword())
      var d = new Date()
      var cd = d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()
      formdata.append('createdat',cd)
      formdata.append('updatedat',cd)
      var result=await postdata('restaurant/restaurant_submit',formdata)
      if(result.status)
      {
        Swal.fire({
          icon: 'success',
          title: 'Restaurant Registration',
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
  



    return(<div className={classes.root}>
        <div className={classes.box}>

        <Grid container spacing={2}>
        <Grid item xs={12}>
        <Heading title={"Restaurant Registeration"}/>
        </Grid>
        <Grid item xs={6}>
        <TextField onFocus={()=>handleError(false,'restaurantName','')}
         error={resError?.restaurantName?.error}
         helperText={resError?.restaurantName?.message}
         onChange={(event)=>setRestaurantName(event.target.value)} label="Restaurant Name" value={restaurantName} fullWidth/>
        </Grid>
        <Grid item xs={6}>
        <TextField onFocus={()=>handleError(false,'ownerName','')}
        error={resError?.ownerName?.error}
        helperText={resError?.ownerName?.message}
         onChange={(event)=>setOwnerName(event.target.value)} label="Owner Name" value={ownerName} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <TextField onChange={(event)=>setPhoneNumber(event.target.value)} label="Phone Number" value={phoneNumber} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <TextField onFocus={()=>handleError(false,'mobileNumber','')}
        error={resError?.mobileNumber?.error}
        helperText={resError?.mobileNumber?.message}
         onChange={(event)=>setMobileNumber(event.target.value)} label="Mobile Number" value={mobileNumber} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <TextField onFocus={()=>handleError(false,'emailid','')}
         error={resError?.emailid?.error}
         helperText={resError?.emailid?.message}
         onChange={(event)=>setEmailid(event.target.value)} label="Email Address" value={emailid} fullWidth/>
        </Grid>
        <Grid item xs={12}>
        <TextField onFocus={()=>handleError(false,'address','')}
         error={resError?.address?.error}
         helperText={resError?.address?.message}
         onChange={(event)=>setAddress(event.target.value)} label="Address"value={address} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <FormControl fullWidth>
        <InputLabel>States</InputLabel>
        <Select onFocus={()=>handleError(false,'stateid','')}
         error={resError?.stateid?.error}
         helperText={resError?.stateid?.message}
         value={stateid} onChange={handleStateChange} label="States" >
        <MenuItem>-Select State-</MenuItem>
        {fillState()}
        </Select>
        <FormHelperText error>{resError?.stateid?.message}</FormHelperText>
        </FormControl>
        </Grid>
        <Grid item xs={4}>
        <FormControl fullWidth>
        <InputLabel>City</InputLabel>
        <Select onFocus={()=>handleError(false,'cityid','')}
         error={resError?.cityid?.error}
         helperText={resError?.cityid?.message}
         label="City" value={cityid} onChange={(event)=>setCityId(event.target.value)} >
        <MenuItem>-Select City-</MenuItem>
        {fillCities()}
        </Select>
        <FormHelperText error>{resError?.cityid?.message}</FormHelperText>
        </FormControl>
        </Grid>
        <Grid item xs={4}>
        <TextField onChange={(event)=>setUrl(event.target.value)} label="URL"value={url} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <TextField onFocus={()=>handleError(false,'fssai','')}
         error={resError?.fssai?.error}
         helperText={resError?.fssai?.message}
         onChange={(event)=>setFssai(event.target.value)} label="Fssai Number" value={fssai} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <TextField onFocus={()=>handleError(false,'gstNo','')}
         error={resError?.gstNo?.error}
         helperText={resError?.gstNo?.message}
         onChange={(event)=>setGstNo(event.target.value)} label="GST Number" value={gstNo} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <FormControl fullWidth>
        <InputLabel>GST Type</InputLabel>
        <Select onFocus={()=>handleError(false,'gstType','')}
         error={resError?.gstType?.error}
         helperText={resError?.gstType?.message}
         label="GST Type" value={gstType} onChange={(event)=>setGstType(event.target.value)}>
        <MenuItem>-Select GST Type-</MenuItem>
        <MenuItem value = "5 Star">5 Star</MenuItem>
        <MenuItem value = "Other">Other</MenuItem>
        </Select>
        <FormHelperText error>{resError?.gstType?.message}</FormHelperText>
        </FormControl>
        </Grid>
        <Grid item xs={4}>
        <Button fullWidth component="label" variant="contained" endIcon={<UploadFile />}>
        <input onFocus={()=>handleError(false,'fileFssai','')}
         onChange={handleFssai} hidden accept="image/*" multiple type="file"/>
           Upload Fssai
        </Button>
        {resError?.fileFssai?.error?<FormHelperText error style={{marginLeft:14}}>{resError?.fileFssai?.message}</FormHelperText>:<></>}
        
        </Grid>
         <Grid item xs={4}>
        <Button fullWidth component="label" variant="contained" endIcon={<UploadFile />}>
        <input onFocus={()=>handleError(false,'fileShopAct','')}
         onChange={handleShopAct} hidden accept="image/*" multiple type="file"/>
           Upload Shop Act
        </Button>
        {resError?.fileShopAct?.error?<FormHelperText error style={{marginLeft:14}}>{resError?.fileShopAct?.message}</FormHelperText>:<></>}
        </Grid>
         <Grid item xs={4}>
        <Button fullWidth component="label" variant="contained" endIcon={<UploadFile />}>
        <input onFocus={()=>handleError(false,'fileLogo','')}
         onChange={handleLogo} hidden accept="image/*" multiple type="file"/>
           Upload Logo
        </Button>
        {resError?.fileLogo?.error?<FormHelperText error style={{marginLeft:14}}>{resError?.fileLogo?.message}</FormHelperText>:<></>}
        </Grid>
        <Grid item xs={4} className={classes.center}  >
        <Avatar
        variant="rounded"
        alt="Remy Sharp"
        src={fileFssai.url}
        sx={{ width: 56, height: 56 }}
        />
        </Grid>
        <Grid item xs={4} className={classes.center}  >
        <Avatar
        variant="rounded"
        alt="Remy Sharp"
        src={fileShopAct.url}
        sx={{ width: 56, height: 56 }}
        />
        </Grid>

        <Grid item xs={4} className={classes.center} >
        <Avatar
        variant="rounded"
        alt="Remy Sharp"
        src={fileLogo.url}
        sx={{ width: 56, height: 56 }}
        />
        </Grid>

        <Grid item xs={6}>
          <Button onClick={handleSubmit} variant="contained" fullWidth>Submit</Button>
        </Grid>
        <Grid item xs={6}>
          <Button onClick={handleReset} variant="contained" fullWidth>Reset</Button>
        </Grid>



        </Grid>
        </div>
    </div>)
}