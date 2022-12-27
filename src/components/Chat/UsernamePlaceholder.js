import { useState } from "react";
import jwt_decode from 'jwt-decode';

const ComposeMessage = (props) => {    

    const [user, setUser] = useState('');
    //connect the name spaces to coming any values
    const changeHandler =(event) =>{
          setUser(event.target.value);      
      };
    
    //connect the submited vlaues by checking state to the API      
    const handleLogin=(event)=>{
        event.preventDefault();
        var decodedUser = jwt_decode(JSON.stringify(sessionStorage.getItem('token')));
       
        props.onUsernameInformed(decodedUser.sub);     
        
    }
    if (props.username){
        return (<p>from: {props.username}</p>)
    }
    return(
        <>
        <form onSubmit={handleLogin}>       
        <button type="submit">Compose</button>
        </form>
        </>
    );
}
export default ComposeMessage;





// import { useState } from "react";

// const UsernamePlaceholder = (props) => {    

//     const [user, setUser] = useState('');
//     //connect the name spaces to coming any values
//     const changeHandler =(event) =>{
//           setUser(event.target.value);      
//       };
    
//     //connect the submited vlaues by checking state to the API      
//     const handleLogin=(event)=>{
//         event.preventDefault();
//         props.onUsernameInformed(user);
//     }
//     if (props.username){
//         return (<h2>Username: {props.username}</h2>)
//     }
//     return(
//         <>
//         <form onSubmit={handleLogin}>
//         <label htmlFor='username'>Username:</label>       
//         <input id='username' type='text' onChange={changeHandler}/>
//         <button type="submit">login</button>
//         </form>
//         </>
//     );
// }
// export default UsernamePlaceholder;