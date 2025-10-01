import { useState,useEffect } from "react";
import MaterialTable from "@material-table/core";
import { makeStyles } from '@mui/styles';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import {Snackbar,Avatar, Grid,TextField,Button,FormHelperText,FormControl} from "@mui/material";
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
      width:"80%",
      height:"auto",
      borderRadius:10,
      background:'#fff',
      padding:15,
      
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

  export default function DisplayAllCategory()
  {
     var classes=useStyles()
     var admin=JSON.parse(localStorage.getItem('ADMIN'))
    const [listCategory,setListCategory]=useState([])
    const [open,setOpen]=useState(false)
    const navigate=useNavigate();

    const[restaurantId,setRestaurantId]=useState('');
    const[categoryName,setCategoryName]=useState('');
    const[categoryId,setCategoryId]=useState('');
    const[fileIcon,setFileIcon]=useState({url:'',bytes:''});
    const[categoryError,setCategoryError]=useState({});
    const[btnStatus,setBtnStatus]=useState(false);
    const[tempFile,setTempFile]=useState({});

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
        setBtnStatus(true) 
      }


      const handleSubmit=async()=>
      {
        if(validation()){
    
        const body={'restaurantid':restaurantId,'categoryname':categoryName,'categoryid':categoryId }
        
        var result=await postdata('restaurant/category_edit_data',body);
        if(result.status)
        {
          Swal.fire({
            icon: 'success',
            title: 'Category Registration',
            text: result.message,
            position:'center',
            timer:5000,
            showConfirmButton:false,
                
            
          })
          
        }
        else
        {
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: result.message,
            position:'center',
                timer:5000,
                showConfirmButton:false,
                
    
          })
          
        }
        }
      }
    
      const handleCancel=()=>{
        setBtnStatus(false);
        setFileIcon(tempFile)
      }
    
      const editImage=async()=>{
        var formData=new FormData()
        formData.append('categoryid',categoryId)
        formData.append('fileIcon',fileIcon.bytes)
    
        var result=await postdata('restaurant/category_edit_icon',formData)
        if(result.status)
        {
          Swal.fire({
            icon: 'success',
            title: 'Icon Update',
            text: result.message,
            position:'center',
            timer:5000,
            showConfirmButton:false,
                
            
          })
          
        }
        else
        {
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: result.message,
            position:'center',
            timer:5000,
            showConfirmButton:false,
           
    
          })
         
        }
        setBtnStatus(false)
    }
    
      const editDeleteButton=()=>{
        return(<div>
           <Button onClick={editImage}>Edit</Button>
           <Button onClick={handleCancel}>Cancel</Button>
        </div>)
      }
    
      const fetchAllCategory=async()=>{
       var result=await postdata('restaurant/fetch_all_category',{restaurantid:admin.restaurantid})
       setListCategory(result.data)
      };

      const handleEdit=(rowData)=>{
        setRestaurantId(rowData.restaurantid);
        setCategoryName(rowData.categoryname);
        setFileIcon({url:`${serverURL}/images/${rowData.fileIcon}`,bytes:''})
        setCategoryId(rowData.categoryid);
        setTempFile({url:`${serverURL}/images/${rowData.fileIcon}`,bytes:''})
    
        setOpen(true); 
      }
    
      const handleDialogClose=()=>{
        setOpen(false);
        fetchAllCategory()
       }
    
      const showDataInDialog=()=>{
        return(<div>
          <div>
      
        <Grid container spacing={2}>
              
         <Grid item xs={12}>
         <Heading title={"Register Category"}/>
         </Grid>
      
         <Grid item xs={12}>
         <TextField disabled
         value={restaurantId}
         label="Restaurant Id" fullWidth/>
         </Grid>
      
         <Grid item xs={12}>
         <TextField onChange={(event)=>setCategoryName(event.target.value)} 
         onFocus={()=>handleError(false,'categoryName','')}
         error={categoryError?.categoryName?.error}
         helperText={categoryError?.categoryName?.message}
         value={categoryName}
         label="Category Name" fullWidth/>
         </Grid>
      
        <Grid item xs={6}>     
        <Button fullWidth component="label" variant="contained" endIcon={<UploadFile />}>
        <input hidden onChange={handleIcon} accept="image/*" type="file" multiple
        onFocus={()=>handleError(false,'fileIcon','')}/>
        Upload Icon
        </Button>
    {categoryError?.fileIcon?.error?<FormHelperText error style={{marginLeft:10}}>{categoryError?.fileIcon?.message}</FormHelperText>:<></>}
        </Grid>
        <Grid item xs={12} className={classes.center}>
        <Avatar
         variant="rounded"
         alt="Remy Sharp"
         src={fileIcon.url}
         sx={{ width: 56, height: 56,marginRight:77 }}
         />
         <div>
         {btnStatus?editDeleteButton():<></>}
         </div>
         </Grid>            
         </Grid>
         </div>
      </div>)
      }
    
      const showDialogForEdit=()=>{
        return(
         <Dialog maxWidth={'lg'} open={open}>
             <DialogContent >
             {showDataInDialog()}
             </DialogContent>
            <DialogActions>
            <Button onClick={handleSubmit}>Update</Button>
              <Button onClick={handleDialogClose}>Close</Button>
            </DialogActions>
         </Dialog>
        )}
    
      useEffect(function(){
          fetchAllCategory()
      },[]);
    
      const handleDelete=async(rowData)=>{
        Swal.fire({
          title: 'Do you want to delete the record?',
          showDenyButton: true,
          confirmButtonText: 'Delete',
          denyButtonText: `Don't Delete`,
        }).then(async(result) => {
          /* Read more about isConfirmed, isDenied below */
          if (result.isConfirmed) {
            const body={'categoryid':rowData.categoryid}; 
            const result=await postdata('restaurant/category_delete',body)
             if(result.status)      
            {Swal.fire('Deleted!', '', result.message)
            fetchAllCategory()
             }
             else
             Swal.fire('Fail!', '', result.message)
    
          } else if (result.isDenied) {
            Swal.fire('Category not Deleted', '', 'info')
          }
        })
      }

    
      function displayAll() {
        return (
          <MaterialTable
            title="Restaurant List"
            columns={[
              { title: 'RestaurantId', field: 'restaurantid' },
              { title: 'CategoryName', field: 'categoryname' },
              { title: 'Icon',render:rowData=><div><img src={`${serverURL}/images/${rowData.fileicon}`} style={{width:60,height:60,borderRadius:10}} /></div> },
              
            ]}
            data={listCategory}        
            actions={[
              {
                icon: 'edit',
                tooltip: 'Edit category',
                onClick: (event, rowData) => handleEdit(rowData)
              },
              {
                icon: 'delete',
                tooltip: 'Delete category',
                onClick: (event, rowData) => handleDelete(rowData)
              },
              {
                icon: 'add',
                tooltip: 'Add Restaurant',
                isFreeAction: true,
                onClick: (event, rowData) => navigate('/admindashboard/categoryinterface')
              ,}
            ]}
          />
        )
      }
    
       return(
        <div className={classes.rootdisplay}>
          <div className={classes.boxdisplay}>
          {displayAll()}
        </div>
          {showDialogForEdit()}
        </div>
       )
    
       }



