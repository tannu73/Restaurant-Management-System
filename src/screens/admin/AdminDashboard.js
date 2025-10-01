import {Paper,AppBar,Toolbar, Box,Typography, Grid } from '@mui/material';
import { makeStyles } from '@mui/styles';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { FastfoodOutlined,FoodBankOutlined,TableBarSharp,ListSharp,TableRestaurant,ReceiptLongSharp,ReportSharp,LogoutSharp} from '@mui/icons-material';

import DashboardIcon from '@mui/icons-material/Dashboard';
import { Route, Routes,Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { serverURL } from '../../services/FetchNodeServices';
import CategoryInterface from '../category/CategoryInterface';
import DisplayAllCategory from '../category/DisplayAllCategory';
import SubCategoryInterface from '../subcategory/SubCategoryInterface';
import DisplayAllSubCategory from '../subcategory/DisplayAllSubCategory';
import TableInterface from '../table/TableInterface';
import DisplayAllTable from '../table/DisplayAllTable';
import WaiterInterface from '../waiter/waiterinterface';
import DisplayAllWaiter from '../waiter/DisplayAllWaiter';
import WaiterTableInterface from '../waitertable/WaiterTableInterface';
import DisplayAllWaiterTable from '../waitertable/DisplayAllWaiterTable';
import FoodBooking from '../FoodBooking/FoodBooking'
import AllSales from '../allsales/AllSales';
import Summary from './Summary';


const useStyles = makeStyles({
  center:{
    display:'flex',
    justifyContent:'center',
    alignItems:'center'
  },
  leftBarStyle:{
    padding:5,
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    margin:10,
    flexDirection:"column",
  

  },
  nameStyle:{
    fontFamily:'Kanit',
    fontSize:17,
    fontWeight:'bold',
    marginTop:5,
    marginBottom:2,
    

  },
  phoneStyle:{
    fontFamily:'Kanit',
    fontSize:13,
    fontWeight:'bold',
    color:'#636e72'

  },
  emailStyle:{
    fontFamily:'Kanit',
    fontSize:13,
    fontWeight:'bold',
    color:'#636e72'

  },
 // menuStyle:{
   // fontFamily:'Kanit',
   // fontSize:18,
   // fontWeight:'bold',
   // display:'flex',
   // justifyContent:'left',
   // width:250,
   // padding:13,
    

 // },
 menuStyle:{
  marginInline:'2px'
 },

  menuitemStyle:{
    fontFamily:'Kanit',
    fontSize:14,
    fontWeight:'bold',
  }
  
});

export default function AdminDashboard(props){
  var classes=useStyles()
  var navigate=useNavigate()
  var admin=JSON.parse(localStorage.getItem('ADMIN'))

  const handleLogout=()=>{
    localStorage.clear()
    navigate('/adminlogin')

  }
    return(
        <Box sx={{ flexGrow: 1 }}>
        <AppBar position="fixed">
          <Toolbar variant="dense">
            <Typography variant="h6" color="inherit" component="div">
              {admin.restaurantname}
            </Typography>
          </Toolbar>
        </AppBar>
        <Grid container spaces={3} style={{marginTop:46}}>
        <Grid item xs={2.2} style={{paddingLeft:5}}>
        <Paper>
          <div className={classes.leftBarStyle}>
          <img src={`${serverURL}/images/${admin.filelogo}`} width='100'/>
          <div className={classes.nameStyle}>{admin.ownername}</div>
          <div className={classes.emailStyle}>{admin.emailid}</div>
          <div className={classes.phoneStyle}>+91{admin.mobilenumber}</div>
          </div>
          <div className={classes.menuStyle}>  
        <List >
        < Divider />
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/summary')}>
        <ListItemIcon>
         <DashboardIcon/>
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Dashboard</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/displayallcategory')}>
        <ListItemIcon>
        <FastfoodOutlined />
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Category List</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/displayallsubcategory')}>
        <ListItemIcon>
        <FoodBankOutlined />
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Food Item List</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/displayalltable')}>
        <ListItemIcon>
        <TableBarSharp/>
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Table List</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/displayallwaiter')}>
        <ListItemIcon>
        <ListSharp />
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Waiters List</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/displayallwaitertable')}>
        <ListItemIcon>
        <TableRestaurant/>
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Waiter Table List</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/foodbooking')}>
        <ListItemIcon>
        <ReceiptLongSharp />
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Billing</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/admindashboard/allsales')}>
        <ListItemIcon>
        <ReportSharp />
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Sales Report</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={handleLogout}>
        <ListItemIcon>
        <LogoutSharp />
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Log out</span>} />
        </ListItemButton>
        </ListItem>
         </List>
        </div>
        </Paper>
        </Grid>
        <Grid item xs={9.8} style={{padding:20}}>
        
        <Routes>
        <Route path="/" element={<Navigate to="/admindashboard/Summary" replace={true} />}/>
        <Route element={<CategoryInterface/>} path="/categoryinterface"/>
        <Route element={<DisplayAllCategory/>} path="/displayallcategory"/>
        <Route element={<SubCategoryInterface/>} path="/subcategoryinterface"/>
        <Route element={<DisplayAllSubCategory/>} path="/displayallsubcategory"/>
        <Route element={<TableInterface/>} path="/tableinterface"/>
        <Route element={<DisplayAllTable/>} path="/displayalltable"/>
        <Route element={<WaiterInterface/>} path="/waiterinterface"/>
        <Route element={<DisplayAllWaiter/>} path="/displayallwaiter"/>
        <Route element={<WaiterTableInterface/>} path="/waitertableinterface"/>
        <Route element={<DisplayAllWaiterTable/>} path="/displayallwaitertable"/>
        <Route element={<FoodBooking/>} path="/foodbooking"/>
        <Route element={<AllSales/>} path="/allsales"/>
        <Route element={<Summary/>} path="/summary"/>
        </Routes>

        </Grid>

        </Grid>
      </Box>
    )
}