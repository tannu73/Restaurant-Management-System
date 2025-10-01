import { useState,useEffect } from "react";
import MaterialTable from "@material-table/core";
import { makeStyles } from '@mui/styles';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import {Snackbar,Avatar, Grid,TextField,Button,Select,FormHelperText } from "@mui/material";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import UploadFile from '@mui/icons-material/UploadFile';
import Swal from 'sweetalert2';
import Heading from "../../components/heading/Heading";
import { useNavigate } from "react-router-dom";
import {serverURL,getdata,postdata } from "../../services/FetchNodeServices";


const useStyles = makeStyles({
    rootdisplay: {
      width:"auto",
      height:"100vh",
      background:'#dfe4ea',
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
      
    },
    boxdisplay: {
      width:"90%",
      height:"auto",
      borderRadius:10,
      background:'#fff',
      padding:15,
      marginBottom:50,
      
    },

    root: {
      background:'#dfe4ea',
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
      
    },
    box: {
  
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

export default function DisplayAllRestaurant()
{   var classes=useStyles()
    var navigate=useNavigate()
    const [listRestaurant,setListRestaurant]=useState([])
    const [open,setOpen]=useState(false)
    ///////////////// Restaurant Data ///////////////////////
    const [states,setStates]=useState([])
    const [cities,setCities]=useState([])
    const [restaurantid,setRestaurantId]=useState('')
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
    const [tempFile,setTempFile]=useState({fssai:'',shopAct:'',logo:''})
    const [resError,setResError]=useState({})
    const [btnStatus,setBtnStatus]=useState({fssai:false,shopAct:false,logo:false})
     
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

      if(!address)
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

      if(!gstType)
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
      setBtnStatus({...btnStatus,fssai:true})

    }

    const handleShopAct=(event)=>{
      setFileShopAct({url:URL.createObjectURL(event.target.files[0]),bytes:event.target.files[0]})
      setBtnStatus({...btnStatus,shopAct:true})

    }

    const handleLogo=(event)=>{
      setFileLogo({url:URL.createObjectURL(event.target.files[0]),bytes:event.target.files[0]})
      setBtnStatus({...btnStatus,logo:true})

    }

    const handleSubmit=async()=>{
      var error=validation()
      if(error)
      {
        var d = new Date()
        var cd = d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()
        var body={'restaurantname':restaurantName,'ownername':ownerName,'phonenumber':phoneNumber,'emailid':emailid,'address':address,
        'mobilenumber':mobileNumber,'stateid':stateid,'cityid':cityid,'url':url,'fssai':fssai,'gstnumber':gstNo,'gsttype':gstType,
        'updatedat':cd,restaurantid:restaurantid }

      var result=await postdata('restaurant/restaurant_edit_data',body)
      if(result.status)
      {
        Swal.fire({
          icon: 'success',
          title: 'Restaurant Registration',
          text: result.message, 
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true
          
        })

      }

      else
      {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: result.message,
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true
          
        })
        
      }

    }
    
    }


    /////////////////////////////////////////////////////////////

    const handleCancel=(imgStatus)=>{
      if(imgStatus==1)
      {
      setBtnStatus({...btnStatus,fssai:false})
      setFileFssai({url:tempFile.fssai,bytes:''})
      }
      else if(imgStatus==2)
      {
      setBtnStatus({...btnStatus,shopAct:false})
      setFileShopAct({url:tempFile.shopAct,bytes:''})
      }
      else if(imgStatus==3)
      {
      setBtnStatus({...btnStatus,logo:false})
      setFileLogo({url:tempFile.logo,bytes:''})
      }
    }

    const editImage=async(imgStatus)=>{
      if(imgStatus==1)
      {
      var formData=new FormData()
      formData.append('restaurantid',restaurantid)
      formData.append('filefssai',fileFssai.bytes)
      var result=await postdata('restaurant/restaurant_edit_fssai',formData)
      if(result.status)
      {
        Swal.fire({
          icon: 'success',
          title: 'Restaurant Registration',
          text: result.message, 
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true,
        })

        
      }

      else
      {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: result.message,
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true,
          
        })
        
      }

    
    setBtnStatus({...btnStatus,fssai:false})
      }

      else if(imgStatus==2)
      {
      var formData=new FormData()
      formData.append('restaurantid',restaurantid)
      formData.append('fileshopact',fileShopAct.bytes)
      var result=await postdata('restaurant/restaurant_edit_shopact',formData)
      if(result.status)
      {
        Swal.fire({
          icon: 'success',
          title: 'Restaurant Registration',
          text: result.message, 
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true,
          
        })

        
      }

      else
      {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: result.message,
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true,
          
        })
        
      }
       setBtnStatus({...btnStatus,shopAct:false})
       
      }

      else if(imgStatus==3)
      {
      var formData=new FormData()
      formData.append('restaurantid',restaurantid)
      formData.append('filelogo',fileLogo.bytes)
      var result=await postdata('restaurant/restaurant_edit_logo',formData)
      if(result.status)
      {
        Swal.fire({
          icon: 'success',
          title: 'Restaurant Registration',
          text: result.message, 
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true,
          
        })

        
      }

      else
      {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: result.message,
          position:'center',
          timer:4900,
          showConfirmButton:false,
          toast:true,
          
        })
        
      }

    
    setBtnStatus({...btnStatus,logo:false})
      }

      

    }


     

    const editDeleteButton=(imgStatus)=>{
      return(<div>
        <Button onClick={()=>editImage(imgStatus)}>Save</Button>
        <Button onClick={()=>handleCancel(imgStatus)}>Cancel</Button>
      </div>)
    }

    

    const fetchAllRestaurant=async()=>{
    var result=await getdata ('restaurant/fetch_all_restaurant')
    setListRestaurant(result.data)

    }

    const handleEdit=(rowData)=>{
      fetchAllCities(rowData.stateid)
      setRestaurantId(rowData.restaurantid)
      setRestaurantName(rowData.restaurantname)
      setOwnerName(rowData.ownername)
      setPhoneNumber(rowData.phonenumber)
      setMobileNumber(rowData.mobilenumber)
      setEmailid(rowData.emailid)
      setAddress(rowData.address)
      setStateId(rowData.stateid)
      setCityId(rowData.cityid)
      setUrl(rowData.url)
      setFssai(rowData.fssai)
      setGstNo(rowData.gstnumber)
      setGstType(rowData.gsttype)
      setFileFssai({url:`${serverURL}/images/${rowData.filefssai}`,bytes:''})
      setFileShopAct({url:`${serverURL}/images/${rowData.fileshopact}`,bytes:''})
      setFileLogo({url:`${serverURL}/images/${rowData.filelogo}` ,bytes:''})
      setTempFile({fssai:`${serverURL}/images/${rowData.filefssai}`,shopAct:`${serverURL}/images/${rowData.fileshopact}`,logo:`${serverURL}/images/${rowData.filelogo}`})

      
      setOpen(true)
    }

    const handleDialogClose=()=>{
      setOpen(false)
      fetchAllRestaurant()
    }

    const showData=()=>{
      return(<div>
        <div>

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
         onChange={(event)=>setAddress(event.target.value)} label="Address" value={address} fullWidth/>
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
        <TextField onChange={(event)=>setUrl(event.target.value)} label="URL" value={url} fullWidth/>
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
        <div>
          {btnStatus.fssai?editDeleteButton(1):<></>}
        </div>
        </Grid>
        <Grid item xs={4} className={classes.center}  >
        <Avatar
        variant="rounded"
        alt="Remy Sharp"
        src={fileShopAct.url}
        sx={{ width: 56, height: 56 }}
        />
        <div>
        {btnStatus.shopAct?editDeleteButton(2):<></>}
        </div>
        </Grid>

        <Grid item xs={4} className={classes.center} >
        <Avatar
        variant="rounded"
        alt="Remy Sharp"
        src={fileLogo.url}
        sx={{ width: 56, height: 56 }}
        />
        <div>
        {btnStatus.logo?editDeleteButton(3):<></>}
        </div>
        </Grid>

       
        



        </Grid>
        </div>
    </div>)
    }

    const showDataForEdit=()=>{
      return(
        <Dialog maxWidth={'lg'} open={open}>
        <DialogContent>
           {showData()}
        </DialogContent>
        <DialogActions>
        <Button onClick={handleSubmit}>Edit</Button>
        <Button onClick={handleDialogClose}>Close</Button>
        </DialogActions>

        </Dialog>
      )
    }

    useEffect(function(){
        fetchAllRestaurant()
  
      },[])

      const handleDelete=async(rowData)=>{
          Swal.fire({
            title: 'Do you want to delete the record?',
            showDenyButton: true,
            confirmButtonText: 'Delete',
            denyButtonText: `Don't Delete`,
          }).then(async(result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
             var body={'restaurantid':rowData.restaurantid}
             var result=await postdata('restaurant/restaurant_delete',body)
            if(result.status)
            {
              Swal.fire('Deleted!', '', result.message)
              fetchAllRestaurant()
            }
              else
              Swal.fire('Fail!', '', result.message)
              
            } else if (result.isDenied) {
              Swal.fire('Restaurant not Delete', '', 'info')
            }
          })

      }

      const handleAdd=()=>[

      ]

    function displayAll() {
        return (
          <MaterialTable
            title="Restaurant List"
            columns={[
            { title: 'Restaurant',render:rowData=><><div>{rowData.restaurantname}</div><div>{rowData.ownername}</div></> },
            { title: 'Ownername',render:rowData=><><div>{rowData.address}</div><div>{rowData.cityname},{rowData.statename}</div></> },
            { title: 'Contact',render:rowData=><><div>{rowData.phonenumber}</div><div>{rowData.mobilenumber}</div><div>{rowData.emailid}</div></> },
            { title: 'Documents',render:rowData=><><div>Fssai:{rowData.fssai}</div><div>SA:{rowData.gstnumber}/{rowData.gsttype}</div></> },
            { title: 'Website',render:rowData=><><div><a href={rowData.url}>Visit</a></div></> },
            { title: 'Logo',render:rowData=><><div><img src={`${serverURL}/images/${rowData.filelogo}`} style={{width:51,height:50,borderRadius:10}} /></div></> },
             

            ]}
            data={listRestaurant}
            actions={[
              {
                icon: 'edit',
                tooltip: 'Edit Restaurant',
                onClick: (event, rowData) => handleEdit(rowData)
              },
              {
                icon: 'delete',
                tooltip: 'Delete Restaurant',
                onClick: (event, rowData) => handleDelete(rowData)
              },
              {
                icon: 'add',
                tooltip: 'Add Restaurant',
                isFreeAction:'true',
                onClick: (event, rowData) => handleAdd(rowData)
              }
            ]}
          />
        )
      }

    return(
        <div className={classes.rootdisplay}>
        <div className={classes.boxdisplay}>
        {displayAll()}
      </div>
        {showDataForEdit()}
    </div>)
}