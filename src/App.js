import "./App.css";
import "./customPage.css";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import HomePage from './pages/HomePage.js';
import CreateRestaurantPage from "./pages/CreateRestaurantPage";
import CreateAccountPage from "./pages/CreateAccountPage";
import LoginPage from "./pages/LoginPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import ViewRestaurantPage from "./pages/ViewRestaurantPage";
import { AuthProvider } from "./utils/auth";
import RequireAuth from "./utils/RequireAuth";
import ChatPage from "./pages/ChatPage";
import RestaurantManagementPage from "./pages/RestaurantManagementPage";
import ProfilePage from "./pages/ProfilePage";
// import ViewRestaurantAdmin from './components/Restaurnats/ViewRestaurantAdmin';
import ViewRestaurantAdmin from './components/Restaurnats/ViewRestaurantAdmin'
import NotificationsPage from "./pages/NotificationsPage";
import CheckoutPage from "./pages/CheckoutPage";

import YoutubeForm from "./pages/FormikTrial";

function App() {
  
  return (
    <div className="App">
      <AuthProvider>
      <Router>      
        <Routes>          
          <Route path="/" element={<HomePage />} />           
          <Route path="/login" element={<LoginPage />} /> 
          <Route path="/createAccount" element={<CreateAccountPage />} />          
          <Route path="/viewRestaurant" element={<ViewRestaurantPage/>} />
          <Route path="/checkout/:id" element={<CheckoutPage/>} />             
         
          <Route path="/yup" element={<YoutubeForm/>} />          
          <Route path="/chat" element={<ChatPage/>} />      
          <Route element={<RequireAuth allowedRoles={["ADMIN"]}/>}>                       
             <Route path="/restaurantManagemnt" element={<RestaurantManagementPage />} />   
             <Route path="/createRestaurant" element={<CreateRestaurantPage />} /> 
             <Route path="res/:id" element={<ViewRestaurantAdmin />} />                            
          </Route>
          <Route element={<RequireAuth allowedRoles={["ADMIN","CUSTOMER"]}/>}>  
             <Route path="/notifications" element={<NotificationsPage/>} />              
             <Route path="/profile" element={<ProfilePage />} />             
             {/* <Route path="/checkout/:id" element={<CheckoutPage/>} />  */}
          </Route>                
          <Route path="/unauthorized" element={<UnauthorizedPage />} /> 
        </Routes>
      </Router>
      </AuthProvider>
    </div>
  );
}

export default App;
