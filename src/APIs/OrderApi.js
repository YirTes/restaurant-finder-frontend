import axios from "axios";

const BASE_URL = "http://localhost:8080/orders";


const OrderAPI = {   
    createOrder: (orders) => axios.post(BASE_URL, orders)
            .then(response => response.data.orderId),
            
   
};
export default OrderAPI;