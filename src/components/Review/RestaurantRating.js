import StarRatings from 'react-star-ratings';
import { useEffect, useState } from "react";
import '../Review/RestaurantRating.css';
import Heart from "react-heart";

function RestaurantRating(){

    const [rating, setRating] = useState(3.5);
    const [active, setActive] = useState(false);
  
   
    return(
        <div className='rating-container'>
         <StarRatings
           rating={rating}
           starRatedColor="rgb(239, 129, 33)"
           starHoverColor="rgb(239, 129, 33)"          
           starDimension="17px"
           starSpacing="0px"
           changeRating={rate => setRating(rate)}
           numberOfStars={5}
           isAggregateRating={true}          
        />
        <div className='heart'>
       <Heart 
       isActive={active} onClick={() => setActive(!active)}
       /></div>
        {/* <p>Rating: {rating}</p> */}
   
     </div>
    );
}
export default RestaurantRating