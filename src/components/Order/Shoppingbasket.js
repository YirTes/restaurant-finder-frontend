import { useState, useEffect } from "react";
import '../Order/ShoppingBasket.css';
import OrderAPI from "../../APIs/OrderApi";

function ShoppingBasket(props){  
    var restaurantId = localStorage.getItem("restaurant");
    var basketkey = "basket" + restaurantId;
    const [orderItems, setOrderItems] = useState([]);   
    // const [restaurant, setRestaurant] = useState({});
    const [checkout, setCheckout] = useState("");
//    useEffect(()=>{
//     setRestaurant(props.restaurant);
//    }, []);
   
    const refreshList=()=>{
        if(localStorage.getItem(basketkey) !== null){
            setOrderItems(JSON.parse(localStorage.getItem(basketkey)));
        }
        {props.setRefreshBasket(false)};       
      
    }
    //send order to chekout
    const handleSendOrder=()=>{
         var restaurant = {"id":1,"name":"Sakana","cuisine":null,"minOrder":null,"city":"Eindhoven","street":"st1","houseNr":null,"menu":[{"id":3,"name":"Teriyaki","description":"chicken with rice and teriyaki sauce","price":13},{"id":13,"name":"sia chew","description":"pork","price":23},{"id":14,"name":"Orange chicken","description":"halal","price":12}]};
        var newOrder = {restaurant, orderItems};
        console.log(JSON.stringify(newOrder));
         OrderAPI.createOrder(newOrder)
        .then(response=>setCheckout(response));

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
                                    {/* <h1>here{JSON.stringify(restaurant)}</h1> */}
                                <p>Subtotal<p className="item-price-text"> € 
                                {calculateSubtotal}
                                </p></p>


                                <p>Delivery costs <p className="item-price-text"> € 0,00 </p></p>
                                <h4>Total <h4 className="item-price-total">€ {calculateTotal}</h4></h4>
                                <button onClick={handleSendOrder} className="checkout-btn">Checkout {"(€"} {calculateTotal}{")"}</button>


                                </div>
                            </div>
                        </div>                    
                    </div>
                     
                      )
                }else{
                    return(
                       <div>
                          <img className='empty-basket' src={require('../../images/emptyBasket.png')} /> 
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