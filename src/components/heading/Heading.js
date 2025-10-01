import logo from '../../assets/chef logo.png'
import list from '../../assets/list.png'
import { useNavigate } from 'react-router-dom'
export default function Heading({title,myroute})
{   var navigate=useNavigate()
    return(
        <div style={{ fontFamily:'Kanit',
        fontWeight:'bold',
        fontSize:23,
        letterSpacing:0.6,
        alignItems:'center',
        display:'flex',
        flexDirection:'row'}}>

         <img src={logo} width="60" />
         <div style={{paddingLeft:10}}>{title} </div>
         <img src={list} width="40" style={{marginLeft:'auto'}} onClick={()=>navigate(`${myroute}`)} />
         </div>
    )
}