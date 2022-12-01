// import logo from './logo.svg';
import "./App.css";
import "./customPage.css";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import HomePage from './pages/HomePage.js';
import CreateRestaurantPage from "./pages/CreateRestaurantPage";
import LoginPage from "./pages/LoginPage";
import AdminOnlyPage from "./pages/AdminOnlyPage";
import AllLoggedInUsersPage from "./pages/AllLoggedInUsersPage";

function App() {
  return (
    <div className="App">
      <Router>      
        <Routes>          
          <Route path="/" element={<HomePage />} />   
          <Route path="/createRestaurant" element={<CreateRestaurantPage />} />   
          <Route path="/login" element={<LoginPage />} /> 
          <Route path="/loggedin" element={<AllLoggedInUsersPage/>} /> 
          <Route path="/admin" element={<AdminOnlyPage />} />        
        </Routes>
      </Router>
    </div>
  );
}

export default App;
