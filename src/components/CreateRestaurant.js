import React,{ Component } from "react";
import RestaurantAPI from  '../APIs/RestaurantApi';

class CreateRestaurant extends Component{
    constructor(props){
        super(props)
        this.state ={
            id: '',
            name: '',
            city: '',
            street: ''

        }
    }
    changeHandler =(e) =>{
        this.setState({
            [e.target.name]: e.target.value
        })
    }
    submitHandler = e =>{
        e.preventDefault()
        console.log(this.state)
        RestaurantAPI.createRestaurant(this.state);
    }
    
render(){
    const {id, name, city, street} = this.state
    return(
    <div>
        <form onSubmit={this.submitHandler}>
           <div>
            <label htmlFor="id">Id Number</label><br/>
              <input type="text" name="id" value={id}
              onChange={this.changeHandler}/>
           </div>
           <div>
           <label htmlFor="name">Name</label><br/>
              <input type="text" name="name" value={name}
              onChange={this.changeHandler}/>
           </div>
           <div>
           <label htmlFor="city">City</label><br/>
              <input type="text" name="city" value={city}
              onChange={this.changeHandler}/>
           </div>
           <div>
           <label htmlFor="street">Street</label><br/>
              <input type="text" name="street" value={street}
              onChange={this.changeHandler}/>
           </div>
           <button type="submit">Submit</button>
        </form>
    </div>
    )
}
}
export default CreateRestaurant;

