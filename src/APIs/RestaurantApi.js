import axios from "axios";
import AuthAxios from "../utils/AuthAxios";

const BASE_URL = "http://localhost:8080/restaurants";


const RestaurantAPI = {
    
    //All users with different roles are able to see list of restaurans 
    getRestaurants: () => axios.get(BASE_URL)
        .then(response => response.data.restaurants),
    
    //All users with different roles are able to see a restaurnat details
    getRestaurantById: (id) => axios.get(BASE_URL + "/" + id)
        .then(response => response.data),
   
    //create restaurant admin only
    // createRestaurant: newRestaurant => AuthAxios.authAxios(BASE_URL).post("/", newRestaurant)
    //     .then(response => response.data.id),
        createRestaurant: newRestaurant => AuthAxios.authAxios(BASE_URL).post("/", newRestaurant)
        .then(response => response.data),
    
    
    //delete restaurant admin only
    deleteRestaurant: id => AuthAxios.authAxios(BASE_URL).delete("/" + id)
        .then(response => response.data),
    
    //update restaurant admin only
    updateRestaurnat:(updatedData) =>  AuthAxios.authAxios(BASE_URL).put("/" + updatedData.id, updatedData)
        .then(response => response.data), 
     
      
    //All users with different roles are able to search by name 
    getRestaurantByName: (name) => axios.get(BASE_URL + "/search?name=" + name)
        .then(response => response.data.restaurants), 
        
    //All users with different roles are able to filter restaurnat by ratings 
    getRestaurantByRating: (rating) => axios.get(BASE_URL + "/rating?rating=" + rating)
        .then(response => response.data.restaurants),     

};
export default RestaurantAPI;

