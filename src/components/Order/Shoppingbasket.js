import { useState, useEffect } from "react";
import '../Order/ShoppingBasket.css';
import { useNavigate } from "react-router";


function ShoppingBasket(props){  
    const navigate = useNavigate();
    var restaurantId = localStorage.getItem("restaurant");
    var basketkey = "basket" + restaurantId;
    const [orderItems, setOrderItems] = useState([]);  

    const refreshList=()=>{
        if(localStorage.getItem(basketkey) !== null){
            setOrderItems(JSON.parse(localStorage.getItem(basketkey)));
        }
        {props.setRefreshBasket(false)};       
      
    }
    //send order to chekout
    const handleSendOrder=(event)=>{
        event.preventDefault();
        navigate('/checkout/' + event.target.value);
    }
    //remove item from shopping cart
    const handleRemoveItem =(event)=>{  
        event.preventDefault();  
        const existingEntries = JSON.parse(localStorage.getItem(basketkey));
        existingEntries.splice(event.target.value,  1);
        localStorage.setItem(basketkey, JSON.stringify(existingEntries));
        setOrderItems(existingEntries);            
          
    }
    // calculate and set subtotal peice of shopping cart
    const calculateSubtotal= (orderItems?.reduce((totalSum,item) =>  
    totalSum = totalSum + item.price , 0 ))
   
    // calculate and set total price of shopping cart by adding delivery cost
    const calculateTotal=  (
        orderItems?.reduce((totalSum,item) =>  
      totalSum = totalSum + item.price , 0 ) + 0.00)
    

    useEffect(() => { 
       
        refreshList();            
      }, [props.st]); 

      return (          
         <>  
         {(()=>{
            if(orderItems.length >= 1){
                return(

                    <div className="basket-container">
                        <div className="flex-basket-container">
                            <div className="basket-items-container">
                               <div className="fixed-basket-item-container">
                                  {orderItems?.map((item, index) =>
                                  <div key={index}>                               
                                   <h4>{item.name} 
                                   <p className="item-price-text"> € {item.price}                                   
                                   </p></h4>
                                   <button value={index} onClick={handleRemoveItem}>Remove</button>                            
                                  </div>                           
                                  )}
                                  </div>
                            </div>
                            <div className="basket-checkout-container">
                                <div>                                    
                                <p>Subtotal<p className="item-price-text"> € 
                                {calculateSubtotal}
                                </p></p>
                                <p>Delivery costs <p className="item-price-text"> € 0,00 </p></p>
                                <h4>Total <h4 className="item-price-total">€ {calculateTotal}</h4></h4>                               
                                <button value={restaurantId} onClick={handleSendOrder} className="checkout-btn">Checkout {"(€"} {calculateTotal}{")"}</button>
                                </div>
                            </div>
                        </div>                    
                    </div>
                     
                      )
                }else{
                    return(
                       <div>
                          <img alt="empty-basket-display-pic" className='empty-basket' src={require('../../images/emptyBasket.png')} /> 
                          <h2>Fill your basket</h2>
                          <p>Your basket is empty</p>
                       </div>
                    )
                }

         })()}
        
         </>
         
      )
   
}
export default ShoppingBasket;