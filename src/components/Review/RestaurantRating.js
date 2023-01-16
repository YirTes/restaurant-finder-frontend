import StarRatings from 'react-star-ratings';
import { useEffect, useState } from "react";
import '../Review/RestaurantRating.css';
import ReviewAPI from '../../APIs/ReviewApi';

function RestaurantRating(props){

    
    const [rating, setRating] = useState(0);
    
    useEffect(()=>{
        ReviewAPI.getAverageRating(props.restaurantId)
        .then(response=>{setRating(response)
        console.log(response)}) 
      }, [props.restaurantId]);
  
   
    return(
        <div className='rating-container'>
          
         <StarRatings
           rating={rating}       
           starRatedColor="rgb(239, 129, 33)"
           starHoverColor="rgb(239, 129, 33)"          
           starDimension="17px"
           starSpacing="0px"        
           numberOfStars={5}
           isAggregateRating={true}          
        />  <>{Math.round(rating*10)/10}</>
       
   
     </div>
    );
}
export default RestaurantRating;