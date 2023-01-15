import MenuAPI from "../../APIs/MenuAPI";

 const handleDeleteMenuItem =(event) =>{
  event.preventDefault();
  MenuAPI.deleteMenuItem(event.target.value)
    .catch(error => console.log(error));;

}
function ViewMenuListAdmin(props){

    return(
        <div>
            <table>
             <tr>
               <th>Id</th> 
               <th>Name</th>
               <th>Price</th>
               <th>Description</th>           
               <th>Action</th>                                         
             </tr>     
           {props.restaurant?.menu?.length > 0
            ? props.restaurant.menu.map((item) => {
              return (                
                <tr key={item.id}>               
                   <td>{item.id}</td>  
                   <td>{item.name}</td>
                   <td>{item.description}</td>
                   <td>{item.price}</td>                    
                   <td>
                      <button type='submit' >
                        Open</button>
                      <button className='open-button'  type='button'>
                        Update</button>
                      <button className='open-button'  type='submit'  value={item.id} onClick={handleDeleteMenuItem} >
                        Delete</button>
                   </td>                                                 
                </tr>                
              )
            })
            : ""
          }   
                 
      </table>
        </div>
    )
    
}
export default ViewMenuListAdmin;