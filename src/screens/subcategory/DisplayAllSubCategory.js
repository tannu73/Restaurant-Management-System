import { useState,useEffect } from "react";
import MaterialTable from "@material-table/core";
import { makeStyles } from '@mui/styles';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import {Snackbar,Avatar, Grid,TextField,Button,Select,FormHelperText,FormControlLabel,FormLabel,RadioGroup,Radio } from "@mui/material";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import UploadFile from '@mui/icons-material/UploadFile';
import Swal from 'sweetalert2';
import Heading from "../../components/heading/Heading";
import {serverURL,getdata,postdata } from "../../services/FetchNodeServices";
import { useNavigate } from "react-router-dom";


const useStyles = makeStyles({
    rootdisplay: {
      width:"auto",
      height:"109vh",
      background:'#dfe4ea',
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
      
    },
    boxdisplay: {
      width:"auto",
      height:"auto",
      borderRadius:10,
      background:'#fff',
      padding:15
      
    },

    root: {
      background:'#dfe4ea',
      display:'flex',
      justifyContent:'center',
      alignItems:'center'
      
    },
    box: {
  
      height:"95vh",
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

  export default function DisplayAllSubCategory()
  {
    var classes=useStyles()
    var navigate=useNavigate()
    var admin=JSON.parse(localStorage.getItem('ADMIN'))
    const [listSubCategory,setSubListCategory]=useState([])
    const [open,setOpen]=useState(false)

    const [categories,setCategories]=useState([]);
    const[restaurantId,setRestaurantId]=useState('');
    const[categoryId,setCategoryId]=useState('');
    const[foodItemId,setFoodItemId]=useState('');
    const[foodName,setFoodName]=useState('');
    const[foodType,setFoodType]=useState('');
    const[ingredients,setIngredients]=useState('');
    const[price,setPrice]=useState('');
    const[offerPrice,setOfferPrice]=useState('');
    const[fileIcon,setFileIcon]=useState({url:'',bytes:''});
    const[categoryError,setCategoryError]=useState({});
    const[btnStatus,setBtnStatus]=useState(false);
    const[tempFile,setTempFile]=useState({});


    const handleError=(error,input,message)=>{
      setCategoryError(prevState=>({...prevState,[input]:{'error':error,'message':message}}));
    }

    const validation=()=>
    { 
      let submitRecord=true
      if(!restaurantId)
      {
        handleError(true,'restaurantId',"Please Input Restaurant Id")
        submitRecord=false
      }

      if(!categoryId)
      {
        handleError(true,'categoryId',"Please Select Category")
        submitRecord=false
      }

      if(!foodName)
      {
        handleError(true,'foodName',"Please Input Food Name")
        submitRecord=false
      }

      if(!foodType)
      {
        handleError(true,'foodType',"Please Choose Food Type")
        submitRecord=false
      }

      if(!ingredients)
      {
        handleError(true,'ingredients',"Please Input Ingredients")
        submitRecord=false
      }

      if(!price)
      {
        handleError(true,'price',"Please Input Price")
        submitRecord=false
      }

      if(!offerPrice)
      {
        handleError(true,'offerPrice',"Please Input Offer Price")
        submitRecord=false
      }

      if(!fileIcon.url)
      {
        handleError(true,'fileIcon',"Please Upload Icon")
        submitRecord=false
      }

      return submitRecord
    }

    const fetchAllSubCategory=async()=>{
      var result=await postdata('restaurant/fetch_all_category',{restaurantid:admin.restaurantid})
      setCategories(result.data)
  
      }

      useEffect(function(){
        fetchAllSubCategory()
  
      },[])
  
  
      const fillCategory=()=>{
        return categories.map((item)=>{
        return <MenuItem value={item.categoryid}>{item.categoryname}</MenuItem>
        })
      }

      const handleCategoryChange=(event)=>{
        setCategoryId(event.target.value)
      }

    const handleIcon=(event)=>{
      setFileIcon({url:URL.createObjectURL(event.target.files[0]),bytes:event.target.files[0]})
      setBtnStatus(true)
    }

    const handleSubmit=async()=>{
      var error=validation()
      if(true)
      {
        var body={'restaurantid':restaurantId,'categoryid':categoryId,'foodname':foodName,'foodtype':foodType,'ingredients':ingredients,
        'price':price,'offerprice':offerPrice,'fooditemid':foodItemId,}

      var result=await postdata('subcategory/subcategory_edit_data',body)
      if(result.status)
      {
        Swal.fire({
          icon: 'success',
          title: 'Food Registration',
          text: result.message, 
          position:'center',
          timer:4900,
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
          timer:4900,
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
      formData.append('fooditemid',foodItemId)
      formData.append('fileicon',fileIcon.bytes)
  
      var result=await postdata('subcategory/subcategory_edit_icon',formData)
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
    var result=await postdata ('subcategory/fetch_all_subcategory',{restaurantid:admin.restaurantid})
    setSubListCategory(result.data)

    }


  const handleEdit=(rowData)=>{
    setRestaurantId(rowData.restaurantid);
    setCategoryId(rowData.categoryid);
    setFoodName(rowData.foodname);
    setFoodType(rowData.foodtype);
    setIngredients(rowData.ingredients);
    setPrice(rowData.price);
    setOfferPrice(rowData.offerprice);
    setFoodItemId(rowData.fooditemid);
    setFileIcon({url:`${serverURL}/images/${rowData.fileicon}`,bytes:''})
    setTempFile({url:`${serverURL}/images/${rowData.fileicon}`,bytes:''})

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
      <Heading title={"Food Items"}/>
      </Grid>
      <Grid item xs={6}>
      <TextField disabled
       label="Restaurant Id" value={restaurantId} fullWidth/>
      </Grid>
      <Grid item xs={6}>
      <FormControl fullWidth>
      <InputLabel>Category</InputLabel> 
      <Select onChange={handleCategoryChange}
       onFocus={()=>handleError(false,'categoryId','')}
       error={categoryError?.categoryId?.error}
       helperText={categoryError?.categoryId?.message}
       value={categoryId}
       label="Category">
      <MenuItem>-Select Category-</MenuItem>
      {fillCategory()}
      </Select>
      <FormHelperText error>{categoryError?.categoryId?.message}</FormHelperText>
      </FormControl>
      </Grid>
      <Grid item xs={6} >
      <TextField  onChange={(event)=>setFoodName(event.target.value)}
       onFocus={()=>handleError(false,'foodName','')}
       error={categoryError?.foodName?.error}
       helperText={categoryError?.foodName?.message}
       label="Food Name" value={foodName} fullWidth/>
      </Grid>
      <Grid item xs={6} style={{paddingLeft:100,paddingBottom:10}}>
      <FormControl>
      <FormLabel id="demo-row-radio-buttons-group-label"
       onFocus={()=>handleError(false,'foodType','')}
       error={categoryError?.foodType?.error}
      helperText={categoryError?.foodType?.message}
       >
        Food Type</FormLabel>
      <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group" value={foodType} >
      <FormControlLabel onChange={(event)=>setFoodType(event.target.value)} value="Veg" control={<Radio />} label="Veg" />
      <FormControlLabel onChange={(event)=>setFoodType(event.target.value)} value="Non Veg" control={<Radio />} label="Non Veg" />
      </RadioGroup>
      
      </FormControl>
      </Grid>
      <Grid item xs={12}>
      <TextField onChange={(event)=>setIngredients(event.target.value)}
       onFocus={()=>handleError(false,'ingredients','')}
       error={categoryError?.ingredients?.error}
       helperText={categoryError?.ingredients?.message}
       label="Ingredients" value={ingredients} fullWidth/>
      </Grid>
      <Grid item xs={6}>
      <TextField onChange={(event)=>setPrice(event.target.value)}
       onFocus={()=>handleError(false,'price','')}
       error={categoryError?.price?.error}
       helperText={categoryError?.price?.message}
       label="Price" value={price} fullWidth/>
      </Grid>
      <Grid item xs={6}>
      <TextField onChange={(event)=>setOfferPrice(event.target.value)}
       onFocus={()=>handleError(false,'offerPrice','')}
       error={categoryError?.offerPrice?.error}
       helperText={categoryError?.offerPrice?.message}
       label="Offer Price" value={offerPrice} fullWidth/>
      </Grid>
      <Grid item xs={4}>
      <Button component="label" variant="contained" fullWidth endIcon={<UploadFile />}>
      <input onFocus={()=>handleError(false,'fileIcon','')}
      onChange={handleIcon}
      type="file" hidden accept="image/*" multiple/>
      Upload Icon
      </Button>
      {categoryError?.fileIcon?.error?<FormHelperText error style={{marginLeft:14}}>{categoryError?.fileIcon?.message}</FormHelperText>:<></>}
      </Grid>
      <Grid item xs={12} className={classes.center}  >
      <Avatar
      variant="rounded"
      alt="Remy Sharp"
      src={fileIcon.url}
      sx={{ width: 56, height: 56,marginRight:80}}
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
          const body={'fooditemid':rowData.fooditemid}; 
          const result=await postdata('subcategory/subcategory_delete',body)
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
          title="Food Items List"
          columns={[
            { title: 'RestaurantId', field: 'restaurantid' },
            { title: 'CategoryName', field: 'categoryname' },
            { title: 'Food Name',render:rowData=><><div>{rowData.foodname}</div><div>({rowData.foodtype})</div></> },
            { title: 'Ingredients', field: 'ingredients' },
            { title: 'Price', render:rowData=><><div><s> &#8377;{rowData.price}</s></div><div>&#8377;{rowData.offerprice}</div></> },
            { title: 'Icon',render:rowData=><div><img src={`${serverURL}/images/${rowData.fileicon}`} style={{width:75,height:70,borderRadius:10}} /></div> },
            
          ]}
          data={listSubCategory}        
          actions={[
            {
              icon: 'edit',
              tooltip: 'Edit Food Items',
              onClick: (event, rowData) => handleEdit(rowData)
            },
            {
              icon: 'delete',
              tooltip: 'Delete Food Items',
              onClick: (event, rowData) => handleDelete(rowData)
            },
            {
              icon: 'add',
              tooltip: 'Add Food Items',
              isFreeAction: true,
              onClick: (event, rowData) => navigate('/admindashboard/subcategoryinterface')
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

  