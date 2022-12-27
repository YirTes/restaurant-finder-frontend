import '../components/NavBar.css';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/auth';

const NavBar=()=>{
    const auth = useAuth();
    const handleLogout=()=>{
        auth.logout();        
    }
return(
   
<div >

<ul>
   <div className='to-left'>
   <p className="logo-text">FoodToGo</p>
     </div> 
  <li className='to-left'>
    <Link className='link-to' to='/'>Home</Link>
  </li>  
 
 
  <li className='to-right'>
    <Link onClick={handleLogout} className='link-left' to='/'>Logout</Link>
  </li>  
  
  
</ul>
</div>
)
}
export default NavBar;


// import { NavLink } from "react-router-dom";
// export default function Navbar(){
//     return (
// <nav>
//     <NavLink to='/'>Home</NavLink>
//     <NavLink to='/profile'>ProfileLink</NavLink>
//     <NavLink to='/login'>LoginLink</NavLink>    
// </nav>
//     )
// }