import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({ 
    firstName: Yup.string().required('Required'),
    lastName: Yup.string().required('Required'),
    username: Yup.string().required('Required'),
    password: Yup.string().required('Required'),
    userRole: Yup.string().required('Required...........'),   
    confirmPassword: Yup.string().required('Please retype your password.')
    .oneOf([Yup.ref('password')], 'Your passwords do not match.')

})


