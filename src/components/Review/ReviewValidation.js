import * as Yup from 'yup';

export const reviewValidationSchema = Yup.object({
    review: Yup.string().required('Required...........')
    
})