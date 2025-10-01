import {useEffect,useState} from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import { Dialog,DialogContent,DialogActions,Button, TextField } from '@mui/material';
import { serverURL,getdata,postdata } from '../../services/FetchNodeServices';
import { useSelector,useDispatch } from 'react-redux';

export default function FoodComponent(props) {
    const [listFood,setListFood]=useState([])
    const [tempListFood,setTempListFood]=useState([])
    const [order,setOrder]=useState([])

    var dispatch=useDispatch()
    var foodOrder=useSelector(state=>state.orderData)

    
    
    
    var admin=JSON.parse(localStorage.getItem('ADMIN'))

    useEffect(function(){
     fetchAllFood()
    },[props]);

    const fetchAllFood=async()=>{
     var result=await postdata('subcategory/fetch_all_subcategory_categorywise',{restaurantid:admin.restaurantid,categoryid:props.categoryid})
     setListFood(result.data)
     setTempListFood(result.data)
     };

    const searchFood=(e)=>{
      var temp=tempListFood.filter((item)=>item.foodname.toLowerCase().includes(e.target.value.toLowerCase())) 
      setListFood(temp)
    }

    const handleOrder=(item)=>{
      //alert(props.floorNo+","+props.tableNo)
      var key=`#${props.floorNo}${props.tableNo}`
      


       try{
        var foodlist=foodOrder[key]
        try{
          foodlist[item.fooditemid].qty=parseInt(foodlist[item.fooditemid].qty)+1
        }
        catch(e)
        {
        item.qty=1
        foodlist[item.fooditemid]=item
        foodOrder[key]=foodlist
        }
       }
       catch(e)
       {
        var foodlist={}
        item.qty=1
        foodlist[item.fooditemid]=item
        foodOrder[key]={...foodlist}
       }
      console.log(foodOrder)


      props.setRefresh(!props.refresh)
      dispatch({type:'ADD_ORDER',payload:[key,foodOrder[key]]})

    }

     const handleDialogClose=()=>{
        props.setOpen(false);

       }

    const showFoodList=()=>{
        return listFood.map((item)=>{

       
        return(
        <div>
        <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
        <ListItemButton onClick={()=>handleOrder(item)} sx={{height:30,display:'flex',alignItems:'center',padding:3.3}} alignItems="flex-start">
        <ListItemAvatar>
        <Avatar alt="Remy Sharp" src={`${serverURL}/images/${item.fileicon}`} sx={{width:40,height:40}} />
        </ListItemAvatar>
        <ListItemText
        primary={item.foodname}
        secondary={item.offerprice>0?<span><s> &#8377;{item.price}</s> <b>&#8377;{item.offerprice}</b></span>: <b> &#8377; {item.price}</b>}
         
        />
      </ListItemButton>
      </List>
      <Divider />
      </div>)

      })

    }


    const showFoodDialog=()=>{
        return(
         <Dialog maxWidth={'lg'} open={props.open}>
             <DialogContent >
             <TextField onChange={((e)=>searchFood(e))} fullWidth label="Search Food Items.." variant='standard'/>
             {showFoodList()}
             </DialogContent>
            <DialogActions>
            <Button onClick={handleDialogClose}>Close</Button>
            </DialogActions>
         </Dialog>
        )}

  return (
    <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
    {showFoodDialog()}
    </Box>
  );
}
