import React from 'react'
import ProductGrid from '../Components/ProductGrid';
import Footer from '../Components/Footer';
const categories = [
  "All",
  "Graphic Cart",
  "monotor",
  "power supply",
];
const Home = () => {
  return (
    <div>
      <div className='bg-black'></div>
        <div className='container mx-auto py-10 px-4'>
          <div className='flex gap-4 m-9'>
           {categories.map ((cat) =>{
            return  <button
             className='bg-gray-300 border rounded-md py-2 px-4 text-black active:scale-105 hover:bg-zinc-400 transition-all ease-in '  >
             {cat}
             </button>
           })}
        </div>
        <ProductGrid/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home