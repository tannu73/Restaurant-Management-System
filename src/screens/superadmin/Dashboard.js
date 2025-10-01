
import { Avatar,Paper,AppBar,Toolbar, Box,Typography, Grid } from '@mui/material';
import { makeStyles } from '@mui/styles';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { AddHome,Logout,ListAlt } from '@mui/icons-material';
import RestaurantInterface from '../restaurant/RestaurantInterface';
import DisplayAllRestaurant from '../restaurant/DisplayAllRestaurant';
import { Route, Routes } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { serverURL } from '../../services/FetchNodeServices';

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
    flexDirection:"column"

  },
  nameStyle:{
    fontFamily:'Kanit',
    fontSize:17,
    fontWeight:'bold',
    marginTop:5,
    marginBottom:2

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
  //  fontFamily:'Kanit',
  //  fontSize:18,
   // fontWeight:'bold',
    //display:'flex',
    //justifyContent:'left',
   // width:250,
   
    
 // },
    menuStyle:{
      marginInline:'2px'
    },
  menuitemStyle:{
    fontFamily:'Kanit',
    fontSize:16,
    fontWeight:'bold',
  }
  
});

export default function Dashboard(props){
  var classes=useStyles()
  var navigate=useNavigate()
  var sa=JSON.parse(localStorage.getItem('SUPER'))

  const handleLogout=()=>{
    localStorage.clear()
    navigate('/loginpage')

  }
    return(
        <Box sx={{ flexGrow: 1 }}>
        <AppBar position="fixed">
          <Toolbar variant="dense">
            <Typography variant="h6" color="inherit" component="div">
              Super Admin
            </Typography>
          </Toolbar>
        </AppBar>
        <Grid container spaces={3} style={{marginTop:46}}>
        <Grid item xs={2.2} style={{paddingLeft:5}}>
        <Paper>
         <div className={classes.leftBarStyle}>
          <Avatar src={`${serverURL}/images/${sa.picture}`} variant='circular' style={{width:80,height:80}}/>
          <div className={classes.nameStyle}>{sa.superadminname}</div>
          <div className={classes.emailStyle}>{sa.emailid}</div>
          <div className={classes.phoneStyle}>+919301123085</div>
          </div>
          <div className={classes.menuStyle}>
        <List>
        <Divider />
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/dashboard/restaurantinterface')}>
        <ListItemIcon>
        <AddHome />
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Add restaurant</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={()=>navigate('/dashboard/displayallrestaurant')}>
        <ListItemIcon>
        <ListAlt/>
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Restaurant List</span>} />
        </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
        <ListItemButton onClick={handleLogout}>
        <ListItemIcon>
        <Logout/>
        </ListItemIcon>
        <ListItemText primary={<span className={classes.menuitemStyle}>Log out</span>} />
        </ListItemButton>
        </ListItem>
       
         </List>
        
        </div>
        </Paper>
        
        

        </Grid>
        <Grid item xs={9.8} style={{paddingLeft:5}}>
        <Routes>
        <Route element={<RestaurantInterface/>} path='restaurantinterface'></Route>
        <Route element={<DisplayAllRestaurant/>} path='displayallrestaurant'></Route>

        </Routes>

        </Grid>

        </Grid>
      </Box>
    )
}