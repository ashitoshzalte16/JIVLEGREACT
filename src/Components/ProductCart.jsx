import React from 'react'
import { Link } from 'react-router-dom'


const ProductCart = ({Product}) => {
  return (
    <Link >
    <div className='shadow-lg rounded-lg cursor-pointer  '>
        <img src={Product.image} alt="" />
       <div className='bg-gray-50 p-4'>
         <h2 className='font-semibold text-lg my-4'>{Product.title.substring(0 , 18 ) + '...'}</h2>
         <p className='text-sm text-zinc-500  border-b-2 pb-4'>{Product.description.substring(0 ,50 )+'...'}</p>
         <div className='flex justify-between mt-4
         items-center' >
          <p className='text-xl font-semibold'>${Product.price}</p>
          <p>view Details</p>
          </div>

       </div>
    </div>
    </Link>
  )
}

export default ProductCart