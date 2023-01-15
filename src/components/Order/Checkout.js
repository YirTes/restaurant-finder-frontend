import '../Order/ShoppingBasket.css';
import { useState, useEffect } from "react";
import OrderAPI from '../../APIs/OrderApi';
import { useParams } from 'react-router';


function Checkout(){
    const {id} = useParams(); 
    var restaurnatId = {id};   
    var basket = "basket" + restaurnatId.id;
    const [orderItems, setOrderItems] = useState([]);    
    const [confirmPaidMessage, setConfirmPaidMessage] = useState(null);       

    const [newOrder, setNewOrder] = useState(
        {  restaurantId: restaurnatId.id,
           orderItems: [],
           name: "",
           address: "",
           paymentOption: "",

        });

   
    const refreshList=()=>{
               
        if(localStorage.getItem(basket) !== null){
            setOrderItems(JSON.parse(localStorage.getItem(basket)));
        } 
         
    }      
    useEffect(()=>{
        refreshList();
    }, []); 


    //connect the name spaces to coming any values
    const changeHandler =(e) =>{
        const{name, value} = e.target;        
        setNewOrder((previous)=>{
            return {...previous, [name]: value}
        })        
    };

     //send order to chekout
     const handleSendOrder=(event)=>{  
        event.preventDefault();
      
        newOrder.orderItems = orderItems;
        console.log(newOrder);
        OrderAPI.createOrder(newOrder)
        .then(response=>{
            setConfirmPaidMessage(response)
            localStorage.removeItem(basket);
        }); 
        
    }

     // calculate and set subtotal peice of shopping cart
     const calculateSubtotal= (orderItems?.reduce((totalSum,item) =>  
     totalSum = totalSum + item.price , 0 ))
    
     // calculate and set total price of shopping cart by adding delivery cost
     const calculateTotal=  (
         orderItems?.reduce((totalSum,item) =>  
       totalSum = totalSum + item.price , 0 ) + 0.00)

    return (     

    <div className='checkout-container-grid'>
         <div>
             1
         </div>

         <div>
            <h3>Checkout</h3>
         </div>
         
         <div>                 
                   <form onSubmit={handleSendOrder}>
                   <label htmlFor="name">Name</label><br/>
                   <input type="text" name="name" 
                   onChange={changeHandler}/><br/><br/>

                   <label htmlFor="name">Address</label><br/>
                   <input type="text" name="address" 
                   onChange={changeHandler}/><br/><br/>

                   <label htmlFor="name">Selct payment option</label><br/>
                   <select name="paymentOption" id="paymentOption"  onChange={changeHandler}>
                         <option value="card">Card</option>
                         <option value="paypal">PayPal</option>
                         <option value="cash">Cash</option> 
                   </select><br/><br/>                
                   <button type='submit'>Pay</button>
                   </form>
                   {confirmPaidMessage !== null && <h1>{JSON.stringify(confirmPaidMessage.orderId)}</h1>}                

         </div>

         <div>

           <div className="basket-container">
                <div className="flex-basket-container">
                   <div className="basket-items-container">
                       <div className="fixed-basket-item-container">
                          {orderItems?.map((item, index) =>
                           <div key={index}>                               
                             <h4>{item.name} 
                             <p className="item-price-text"> € {item.price}                    
                             </p></h4>        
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
                  
                   <button className="checkout-btn">Finish</button>

                </div>
            </div>
          </div>                    
          </div>
        </div>
    </div>       
        
    )
}
export default Checkout;



