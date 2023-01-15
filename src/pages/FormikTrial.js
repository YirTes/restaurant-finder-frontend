// import React from "react";
// import { useFormik } from "formik";
// import {validationSchema} from '../pages/TrialValidation'


// const initialValues = {
//     name: '',
//     email: '',
//     channel: ''
// }
// const onSubmit = values => {
//     console.log('Form values', values);
// }

// function YoutubeForm(){
//     const formik = useFormik({
//         initialValues,
//         onSubmit,
//         validationSchema       
//     })
//     console.log('visited fields', formik.touched);
//     return(
//         <div>
//             <form onSubmit={formik.handleSubmit}>
//                 <label htmlFor="name">Name</label>
//                 <input
//                    type="text" 
//                    id='name'
//                    name='name' 
//                    {...formik.getFieldProps('name')}/><br/>
//                 {formik.touched.name && formik.errors.name ? <div>{formik.errors.name}</div> : null}

//                 <label htmlFor="email">Email</label>
//                 <input 
//                     type="email" 
//                     id='email' 
//                     name='email' 
//                     {...formik.getFieldProps('email')} /><br/>
//                 {formik.touched.email && formik.errors.name ? <div>{formik.errors.email}</div> : null}


//                 <label htmlFor="channel">Channel</label>
//                 <input 
//                      type="text" 
//                      id='channel' 
//                      name='channel' 
//                      {...formik.getFieldProps('channel')}/><br/>
//                 {formik.touched.channel && formik.errors.name ? <div>{formik.errors.channel}</div> : null}

//                 <button type="submit">Submit</button>
//             </form>

//         </div>
//     )
// }
// export default YoutubeForm;