import axios from "axios";
import AuthAxios from "../utils/AuthAxios";

const BASE_URL = "http://localhost:8080/restaurants";


const RestaurantAPI = {
    
    getRestaurants: () => axios.get(BASE_URL)
            .then(response => response.data.restaurants
                ),
    // getRestaurants: () => authAxios.get()
    //         .then(response => response.data.restaurants),
    createRestaurant: newRestaurant=> axios.post(BASE_URL, newRestaurant)
        .then(response => response.data.id),
    
    // getRestaurantById: id => AuthAxios.authAxios(BASE_URL).get("/" + id)
    //     .then(response => response.data)

        // getRestaurantById: id => authAxios.get("/" + id)
        // .then(response => response.data)
    getRestaurantById: id => axios.get(BASE_URL + "/" + id)
        .then(response => response.data)

};
export default RestaurantAPI;

