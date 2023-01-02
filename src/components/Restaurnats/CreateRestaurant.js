import React,{ Component } from "react";
import RestaurantAPI from  '../../APIs/RestaurantApi'; 
import '../LoginAccount/LoginForm.css';


class CreateRestaurant extends Component{
    constructor(props){
        super(props)
        this.state ={          
            name: '',
            cuisine: '',
            minOrder: '',
            city: '',
            street: '',
            houseNr: ''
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

    //if semicolon is needed
    // const {id, name, city, street} = this.state;
    const {name, cuisine, minOrder, city, street, houseNr} = this.state;
    return(
        <div className='back-container'>
          <div className='login-container'>
            <div className='header-container'>Restaurant Registration</div>
              
              <form onSubmit={this.submitHandler}>           
                <div>
                   <label htmlFor="name">Name</label><br/>
                   <input type="text" name="name" value={name}
                   onChange={this.changeHandler}/>
                </div>
                <div>
                   <label htmlFor="cuisine">Cuisine</label><br/>
                   <input type="text" name="cuisine" value={cuisine}
                   onChange={this.changeHandler}/>
                </div>
                <div>
                   <label htmlFor="minOrder">Min order</label><br/>
                   <input type="text" name="minOrder" value={minOrder}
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
                <div>
                   <label htmlFor="houseNr">House Nr</label><br/>
                   <input type="text" name="houseNr" value={houseNr}
                   onChange={this.changeHandler}/>
                </div>
                   <button type="submit">Submit</button>
              </form>
            </div>
        </div>
        )
    }
}
export default CreateRestaurant;

