import React from 'react'
import Products from '../../src/Product'
import ProductCart from './ProductCart';
import products from '../../src/Product';

const ProductGrid = () => {
  console.log(Products);
  
  
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-16 my-24'>
      {Products.map((peoduct)=>{
        return <ProductCart key={peoduct.id} Product ={peoduct}/>
      })}
    </div>
  )
}

export default ProductGrid