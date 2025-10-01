import { useState,useEffect } from 'react'
import { Paper } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux';
import { getdata,postdata } from '../../services/FetchNodeServices';



export default function TableComponent(props)
{   
    var navigate=useNavigate()
    var admin=JSON.parse(localStorage.getItem('ADMIN'))
    var foodOrder=useSelector((state)=>state.orderData)
    var foodList=[]

    function calculate(tn)
    {   //alert(tn)
       var cart=foodOrder[tn]
    
    if(cart!=undefined)
    {foodList=Object.values(cart)
    
    
    var totalAmount=foodList.reduce(calculateTotal,0)
    var totalOffer=foodList.reduce(calculateTotalOffer,0)
    return(totalAmount-totalOffer)
    }
     else
     { return 0}

  }

    function calculateTotal(item1,item2){
     return item1+(item2.price*item2.qty)

    }

    function calculateTotalOffer(item1,item2){
      var price=item2.offerprice>0?item2.price*item2.qty:0
      return item1+(price-(item2.offerprice*item2.qty))
    }  


    const[floor,setFloor]=useState([])
    const[tables,setTables]=useState([])
    const[selectedFloor,setSelectedFloor]=useState(-1)
   
    
    const fetchAllFloor=async()=>{
    var result=await postdata('tablebooking/fetch_all_floor',{restaurantid:admin.restaurantid})
     setFloor(result.data)
        
    }

    const fetchAllTables=async(fn,i)=>{
    props.setTableNo('')
    props.setFloorNo(fn)
    var result=await postdata('tablebooking/fetch_all_table_by_floor',{restaurantid:admin.restaurantid,floor:fn})
    setTables(result.data)
    setSelectedFloor(i)
    
    }

    const handleTableClick=(item)=>{
      props.setTableNo(item.tableno)

    }

    const showTables=()=>{
    return tables.map((item)=>{
    return(<Paper onClick={()=>handleTableClick(item)} elevation={3} style={{width:80, height:80, background:'#16a085',cursor:'pointer', display:'flex', justifyContent:'center', alignItems:'center', padding:5, margin:8, borderRadius:5,flexDirection:'column'}}>
    <div style={{fontFamily:'Kanit',fontWeight:'bold',fontSize:16,color:'#fff',padding:2}}>Table{item.tableno}</div>
    <div style={{fontFamily:'Kanit',fontWeight:'bold',fontSize:10,color:'#fff',padding:2}}>Chairs{item.noofchairs}</div>
    <div style={{fontFamily:'Kanit',fontWeight:'bold',fontSize:16,color:'#fff',padding:2}}>&#8377; {calculate(`#${props.floorNo}${item.tableno}`)}</div>
        
    </Paper>)
    })
     
    }

    const showFloor=()=>{
    return floor.map((item,i)=>{
    return(<Paper onClick={()=>fetchAllTables(item.floor,i)} elevation={3} style={{width:80, height:80, background:i==selectedFloor?'#e74c3c':'#fab1a0',cursor:'pointer', display:'flex', justifyContent:'center', alignItems:'center', padding:5, margin:8, borderRadius:5,}}>
      <div style={{fontFamily:'Kanit',fontWeight:'bold',fontSize:16,color:'#fff',padding:2}}>{item.floor}</div>

    </Paper>)
    })
    }


    useEffect(function(){
        fetchAllFloor()
    },[])

    
    return(
    <div style={{display:'flex',flexDirection:'column',padding:5}}>
    <div style={{display:'flex',flexWrap:'wrap',marginBottom:10}}>
     {showFloor()}
    </div>

    <div style={{display:'flex',flexWrap:'wrap'}}>
     {showTables()}
    </div>

    </div>

    )

}
