// import logo from './logo.svg';
import "./App.css";
import "./customPage.css";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import HomePage from './pages/HomePage.js';
import CreateRestaurantPage from "./pages/CreateRestaurantPage";
// import LoginPage from "./pages/LoginPage";
import AdminOnlyPage from "./pages/AdminOnlyPage";
import AllLoggedInUsersPage from "./pages/AllLoggedInUsersPage";
import CreateAccountPage from "./pages/CreateAccountPage";
import { Profile } from "./components/Profile";
import { AuthProvider } from "./components/auth";
import { Login } from "./components/Login";
// import { RequireAuth } from "./components/RequireAuth";
import LoginPage from "./pages/LoginPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import RequireAuth from "./components/RequireAuth";


function App() {
  
  return (
    <div className="App">
      <AuthProvider>
      <Router>      
        <Routes>          
          <Route path="/" element={<HomePage />} />   
          {/* <Route path="/createRestaurant" element={<CreateRestaurantPage />} />    */}
          <Route path="/loggin" element={<Login />} /> 
          <Route path="/login" element={<LoginPage />} /> 
          <Route path="/createAccount" element={<CreateAccountPage />} /> 
          <Route path="/loggedin" element={<AllLoggedInUsersPage/>} /> 
         
          {/* <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />         */}
          {/* authenticated users only page */}
          <Route element={<RequireAuth allowedRoles={"ADMIN"}/>}>         
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<AdminOnlyPage />} />           
          </Route>
          <Route path="/createRestaurant" element={<CreateRestaurantPage />} /> 
          <Route path="/unauthorized" element={<UnauthorizedPage />} /> 
        </Routes>
      </Router>
      </AuthProvider>
    </div>
  );
}

export default App;
