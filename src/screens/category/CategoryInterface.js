import { useState,useEffect } from "react";
import {Avatar,Grid,TextField,Button,FormHelperText } from "@mui/material"
import { makeStyles } from '@mui/styles';
import Heading from "../../components/heading/Heading";
import UploadFile from '@mui/icons-material/UploadFile';
import { serverURL,postdata } from "../../services/FetchNodeServices";
import Swal from "sweetalert2";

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
    width:"60%",
    height:"auto",
    borderRadius:10,
    background:'#fff',
    padding:15
    
  },

  center:{
    display:'flex',
    alignItems:'center',
    
  }

  
});

export default function CategoryInterface()
{   var classes=useStyles()
    const[restaurantId,setRestaurantId]=useState();
    const[categoryName,setCategoryName]=useState('');
    const[fileIcon,setFileIcon]=useState({url:'',bytes:''});
    const[categoryError,setCategoryError]=useState({});


    const handleReset=()=>{
      setCategoryName('');
      setFileIcon({url:'',bytes:''});
    }

    var admin=JSON.parse(localStorage.getItem('ADMIN'))
    useEffect(function(){
    setRestaurantId(admin.restaurantid)

    },[])

    const handleError=(error,input,message)=>{
      setCategoryError(prevState=>({...prevState,[input]:{'error':error,'message':message}}));
    }

    const validation=()=>
    {
      var submitRecord=true
      if(!restaurantId)
      {
        handleError(true,'restaurantId',"Please Input Restaurant Id")
        submitRecord=false
      }

      if(!categoryName)
      {
        handleError(true,'categoryName',"Please Input Restaurant Name")
        submitRecord=false
      }

      if(!fileIcon.url)
      {
        handleError(true,'fileIcon',"Please Upload Icon")
        submitRecord=false
      }
      return submitRecord
    }

      const handleIcon=(event)=>{
        setFileIcon({url:URL.createObjectURL(event.target.files[0]),bytes:event.target.files[0]})
      }

      const handleSubmit=async()=>{
        var error=validation()
        if(error)
        {
        var formdata=new FormData()
        formdata.append('restaurantid',restaurantId)
        formdata.append('categoryname',categoryName)
        formdata.append('fileIcon',fileIcon.bytes)
        var result=await postdata('restaurant/category_submit',formdata)
        if(result.status)
      {
        Swal.fire({
          icon: 'success',
          title: 'Category Registration',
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
        <Heading title={"Category Registeration"} myroute={'/admindashboard/displayallcategory'}/>
        </Grid>
        <Grid item xs={12}>
        <TextField value={restaurantId} disabled
         label="Restaurant Id" fullWidth/>
        </Grid>
        <Grid item xs={12}>
        <TextField onChange={(event)=>setCategoryName(event.target.value)}
         onFocus={()=>handleError(false,'categoryName','')}
         error={categoryError?.categoryName?.error}
         helperText={categoryError?.categoryName?.message}
         label="Category Name" value={categoryName} fullWidth/>
        </Grid>
        <Grid item xs={4}>
        <Button component="label" variant="contained" fullWidth endIcon={<UploadFile />}>
        <input onFocus={()=>handleError(false,'fileIcon','')}
         onChange={handleIcon} type="file" hidden accept="image/*" multiple/>
         Upload Icon
        </Button>
        {categoryError?.fileIcon?.error?<FormHelperText error style={{marginLeft:14}}>{categoryError?.fileIcon?.message}</FormHelperText>:<></>}
        </Grid>
        <Grid item xs={12} className={classes.center}  >
        <Avatar
        variant="rounded"
        alt="Remy Sharp"
        src={fileIcon.url}
        sx={{ width: 56, height: 56,marginLeft:12}}
        />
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