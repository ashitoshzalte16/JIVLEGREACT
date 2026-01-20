import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";

import ProductDetails from "./pages/ProductDeteils";
import CartPages from './pages/CartPages';
import Navbar from './Components/Navbar';

import Snowfall from "react-snowfall";
import  Home  from './Pages/Home';
import Login from './Components/Login';
import SignUp from './Components/SignUp';
import About from './Components/About';
import Contact from './Components/Contact';
import FAQ from './Components/FAQ';
 
const App = () => {
  return (
    <BrowserRouter>
    {/* <Snowfall color='green'/> */}
    <Navbar/>
    
    
    <Routes>
    <Route path='/' element = { <Home/> }/>
    <Route path='/product' element = { <ProductDetails/> }/>
    <Route path='/cart' element = { <CartPages/> }/>
     <Route path="/login" element={<Login />} />
     <Route path="/signup" element={<SignUp />} />
     <Route path="/about" element={<About />} />
     <Route path="/contact" element={<Contact />} />
     <Route path="/faq" element={<FAQ />} />
   </Routes>
 

    </BrowserRouter>
    
    
  )
}
export default App