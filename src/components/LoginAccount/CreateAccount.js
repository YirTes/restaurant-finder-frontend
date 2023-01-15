import React, {useState} from 'react';
import AccountAPI from  '../../APIs/AccountApi'; 
import { useFormik } from 'formik';
import {validationSchema} from './NewAccountInputValidation'
import '../reusableDesigns/PopupBackground.css';
import { useNavigate } from 'react-router-dom';


const initialValues = {    
         firstName: "",
         lastName: "",
         username: "",
         password: "",
         userRole: "CUSTOMER",
         confirmPassword: ""
}
const onSubmit = (values) => {
    console.log('Form values', values.firstName);
    AccountAPI.createAccount({
         firstName: values.firstName,
         lastName: values.lastName,
         username: values.username,
         password: values.password,
         userRole: values.userRole

    })
    .then(res=>(console.log(JSON.stringify(res))))
}


function CreateAccount(){  
   const navigate = useNavigate();

   const handleClose=(event)=>{
      event.preventDefault();
      navigate("/");
      
   }
    
    const formik = useFormik({
        initialValues,
        onSubmit,
        validationSchema       
    })
    
    return(

      <div className='popup-container'>           
        <div className='restaurant-form-container'>
       
        <button className='close-button' onClick={handleClose}>X</button>
      
        <form onSubmit={formik.handleSubmit}>       
           
             <div className='create-form-container'>
                            <h3>Register</h3>      
                <label htmlFor="firstName">First name *</label><br/>
                <input
                   type="text" 
                   id='firstName'
                   name='firstName' 
                   {...formik.getFieldProps('firstName')}/><br/><br/>
                {formik.touched.firstName && formik.errors.firstName ? 
                <div><p className="text-danger">{formik.errors.firstName}</p></div> : null}

                
                <label htmlFor="lastName">Last name *</label><br/>
                <input
                   type="text" 
                   id='lastName'
                   name='lastName' 
                   {...formik.getFieldProps('lastName')}/><br/><br/>
                {formik.touched.lastName && formik.errors.lastName ? 
                <div><p className="text-danger">{formik.errors.lastName}</p></div> : null}


                <label htmlFor="username">Username *</label><br/>
                <input
                   type="text" 
                   id='username'
                   name='username' 
                   {...formik.getFieldProps('username')}/><br/><br/>
                {formik.touched.username && formik.errors.username ? 
                <div><p className="text-danger">{formik.errors.username}</p></div> : null}    
               

                <label htmlFor="password">Password *</label><br/>
                <input
                   type="text" 
                   id='password'
                   name='password' 
                   {...formik.getFieldProps('password')}/><br/><br/>
                {formik.touched.password && formik.errors.password ? 
                <div><p className="text-danger">{formik.errors.password}</p></div> : null}
                
                <label htmlFor="confirmPassword">Confirm password *</label><br/>
                <input
                   type="text" 
                   id='confirmPassword'
                   name='confirmPassword' 
                   {...formik.getFieldProps('confirmPassword')}/><br/><br/>
                {formik.touched.confirmPassword && formik.errors.confirmPassword ? 
                <div><p className="text-danger">{formik.errors.confirmPassword}</p></div> : null}

                {/* <label htmlFor="userRole">Role *</label><br/> */}
                <input
                   type="hidden"
                  //  type="text" 
                   id='userRole'
                   name='userRole' 
                   {...formik.getFieldProps('userRole')}/><br/><br/>
                {formik.touched.userRole && formik.errors.userRole ? 
                <div><p className="text-danger">{formik.errors.userRole}</p></div> : null}           
               
           
            <button type="submit">Create Account</button>
            <p></p>
            </div>
        </form>
    </div>
    </div>

    )

}
export default CreateAccount;





