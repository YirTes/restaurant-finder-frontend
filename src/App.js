import "./App.css";
import "./customPage.css";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import HomePage from './pages/HomePage.js';
import CreateRestaurantPage from "./pages/CreateRestaurantPage";
import CreateAccountPage from "./pages/CreateAccountPage";
import { Profile } from "./components/Profile";
import LoginPage from "./pages/LoginPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import ViewRestaurantPage from "./pages/ViewRestaurantPage";
import { AuthProvider } from "./utils/auth";
import RequireAuth from "./utils/RequireAuth";
import ChatPage from "./pages/ChatPage";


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
          <Route path="/chat" element={<ChatPage/>} />       
         
          <Route element={<RequireAuth allowedRoles={"ADMIN"}/>}>         
             <Route path="/profile" element={<Profile />} />   
             <Route path="/createRestaurant" element={<CreateRestaurantPage />} />                            
          </Route>  
                   
          <Route path="/unauthorized" element={<UnauthorizedPage />} /> 
        </Routes>
      </Router>
      </AuthProvider>
    </div>
  );
}

export default App;
