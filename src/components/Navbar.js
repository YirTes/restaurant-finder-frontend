import '../components/NavBar.css';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/auth';


const NavBar=()=>{
  
  const auth = useAuth();
  
  const handleLogout=()=>{
        auth.logout();        
    }

return(
   
<div>

<ul>
   <div className='to-left'>
   <p className="logo-text">FoodToGo</p>
     </div> 
     <li className='to-left'>
         <Link className='link-to' to='/'>Home </Link>         
     </li>

     {(() => {         
      
       if(auth?.user?.roles?.length >= 1){
        return(
          <>
            <li className='to-left'>
              <Link className='link-to' to='/profile'>Profile </Link>
            </li>
            <li className='to-left'>
                  <Link className='link-to' to='/notifications'>Notifications</Link>
            </li>
            {(() => {
               if(auth?.user?.roles?.includes("ADMIN")){
                return(
                  
                <li className='to-left'>
                  <Link className='link-to' to='/restaurantManagemnt'>Management</Link>
                </li>
                
              
                 )
               } else if(auth?.user?.roles?.includes("CUSTOMER")){
                return(
                  <li className='to-left'>
                     <Link className='link-to' to='/'>Favorites</Link>
                  </li> 
                )
               }
              })()}
         
           
           <li className='to-right'>
              <Link onClick={handleLogout} className='link-left' to='/'>Logout</Link>
           </li>
           <img className='profile-pic' src={require('../images/noprofile.png')} />
           <li className='to-right'>
              <Link className='link-left' to='/profile'>{auth?.user?.sub}</Link>
           </li>
          
            </>         

        )
       }else{
        return(
          <>          
          <li className='to-right'>
             <Link onClick={handleLogout} className='link-left' to='/login'>Login</Link>
          </li>
          <li className='to-right'>
             <Link onClick={handleLogout} className='link-left' to='/createAccount'>Sign up</Link>
          </li>
          </>
          
       )
       }

      
      })()} 
</ul>
</div>
)
}
export default NavBar;








