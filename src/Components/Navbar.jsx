// import React, { useState } from "react";
// import { ShoppingBagIcon, ShoppingCart, User } from "lucide-react";
// import { Link } from "react-router-dom";
// import logo from "../image/logo.svg"
// import  Home from "../Pages/Home"
// import About from "../Pages/About"

// const Navbar = () => {
//    const [isOpen , setIsOpen] = useState(false);
//     const handleUser = ()=>{
//       setIsOpen(!isOpen);
//     }

//   return (
//     <header className="bg-white shadow-md">
//       <>
//         <div className="py-4 shadow-md ">
//           <ul className="container mx-auto flex flex-wrap justify-between md:flex-row px-4 md:px-2 items-center relative">
//             <div className="flex gap-4 ">
//               <li><Link to= {Home}>Home</Link></li>
//               <li><Link to={About}>About</Link></li>
//               <li><Link to="/Contect">Contect</Link></li>
//               <li><Link to="/FAQ">FAQ</Link></li>
//             </div>
//             <div
//             className={`${isOpen ? "flex flex-col absolute right-0 md:right-0 top-12 z-10 bg-zinc-50 p-4 gap-4 " : "hidden" }`}
//             >
//               <li> <Link to="/">SING IN</Link></li>
//               <li><Link to ="/">MY ACCOUNT</Link></li>
//             </div>
//             <User
//             size="30"
//              className="bg-gray-200 text-black rounded cursor-pointer"
//              onClick={handleUser}
//              />
//           </ul>
//         </div>
//         <nav className="flex justify-between item-center container mx-auto md:py-6 py-8 px-2">
//           <div className="flex items-center">
//             <Link to="/" className="bg-gray-700 py-2 px-4 rounded">
//             <img src={logo} alt="" />
//             </Link>
//           </div>
//           <form className="w-1/2 sm:block hidden">
//             <input type="text" placeholder="Search Product......"  className="bg-zinc-100 border border-zinc-100 rounded-md focus:outline-none px-3 py-3 w-full"/>
//           </form>
//           <ShoppingCart
//           size={54}
//           className="cursor-pointer bg-gray-100 py-2 px-3 rounded-full"
//           />
//         </nav>

//       </>
//     </header>
//   );
// };

// export default Navbar;
import React from "react";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../image/logo.svg";
import Login from "./Login";

const Navbar = () => {
  return (
    <header className="bg-white shadow-md">
      <nav className="flex justify-between items-center container mx-auto py-6 px-4">
        {/* Logo */}
        <Link to="/" className="bg-gray-700 py-2 px-4 rounded">
          <img src={logo} alt="Logo" />
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-6 font-medium">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/faq">FAQ</Link>
          </li>
        </ul>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <Link
            to="./Login"
            className="border border-gray-700 px-4 py-2 rounded hover:bg-gray-700 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-900 transition"
          >
            Sign Up
          </Link>

          <ShoppingCart
            size={40}
            className="cursor-pointer bg-gray-100 p-2 rounded-full"
          />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
