
import CategoryInterface from "./screens/category/CategoryInterface";
import DisplayAllCategory from "./screens/category/DisplayAllCategory";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import LoginPage from "./screens/superadmin/LoginPage";
import Dashboard from "./screens/superadmin/Dashboard";
import SubCategoryInterface from "./screens/subcategory/SubCategoryInterface";
import DisplayAllSubCategory from "./screens/subcategory/DisplayAllSubCategory";
import TableInterface from "./screens/table/TableInterface";
import DisplayAllTable from "./screens/table/DisplayAllTable";
import WaiterInterface from "./screens/waiter/waiterinterface";
import DisplayAllWaiter from "./screens/waiter/DisplayAllWaiter";
import WaiterTableInterface from "./screens/waitertable/WaiterTableInterface";
import DisplayAllWaiterTable from "./screens/waitertable/DisplayAllWaiterTable";
import AdminLogin from "./screens/admin/AdminLogin";
import AdminDashboard from "./screens/admin/AdminDashboard";
import FoodBooking from "./screens/FoodBooking/FoodBooking";
import PlusMinus from "./components/PlusMinus/PlusMinus";



function App() {
  return(<div>
     <Router>
      <Routes>
        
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
        <Route element={<LoginPage/>} path="/loginpage"/>
        <Route element={<Dashboard/>} path="/dashboard/*"/>
        <Route element={<AdminLogin/>} path="/adminlogin"/>
        <Route element={<AdminDashboard/>} path="/admindashboard/*"/>
        <Route element={<FoodBooking/>} path="/foodbooking"/>
        <Route element={<PlusMinus/>} path="/plusminus"/>
        
      </Routes>
     </Router>
  </div>)
  
  
}

export default App;
