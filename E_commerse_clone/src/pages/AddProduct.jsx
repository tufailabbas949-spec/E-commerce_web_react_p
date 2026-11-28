import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
const AddProduct = () => {
    const [product, setProduct] = useState(JSON.parse(localStorage.getItem("products")) ||[])
    // console.log(product)
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        mode:"onChange"
    });
// console.log(errors)
    const handleS = async(e) => {
         console.log(e)
        await  setProduct([...product,e])
         localStorage.setItem("products",JSON.stringify(product))
       
        console.log("function inside",product)
    }
    console.log("function outside",product)
    return (
        <div className='h-100 w-full flex items-center justify-center '>

            <form onSubmit={handleSubmit(handleS)} className='flex p-3 gap-2 text-end items-center justify-center flex-col bg-gray-100 shadow-2xl h-80 w-80 border-2 rounded-3xl '
            >
                <input {...register('productName', {
                    required: "productName is required"
                })} className='w-full p-2 border-2 rounded-2xl ' type='text' placeholder='enter product name ' />
                {errors.productName && <p className=' text-red-600'>{errors.productName.message}</p>}
                <input  {...register('productDecreption', {
                    required: "productDecreption is required"
                })} className='w-full p-2 border-2 rounded-2xl ' type='text' placeholder='enter product description ' />
                {errors.productDecreption && <p className=' text-red-600'>{errors.productDecreption.message}</p>}
                <input  {...register('productPrice', {
                    required: "productPrice is required"
                })} className='w-full p-2 border-2  rounded-2xl' type='text' placeholder='enter product price' />
                {errors.productPrice && <p className=' text-red-600'>{errors.productPrice.message}</p>}
                <input className='w-full p-2 border bg-blue-500 rounded-2xl ' type='submit' />
            </form>
            
        </div>
    )
}

export default AddProduct