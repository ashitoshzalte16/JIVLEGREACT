import React from "react";
import logo from "../image/logo.svg";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-900 shadow-md">
      <div className="container mx-auto px-4">
        <div className="min-h-16">
          <div className="flex justify-between items-center flex-col md:flex-row py-10">
            <h2 className="text-4xl font-bold text-white">Subscribe</h2>
            <form className="md:w-1/3 w-full mt-8 md:mt-0 relative">
              <input
                type="text"
                placeholder="Enter Your Email..."
                className="px-4 py-4 rounded-full shadow-md w-full"
              />
              <button className="bg-gray-200 py-3 px-4 rounded-full absolute right-3 top-1">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="bg-slate-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 ml-60">
            <div>
              <img src={logo} alt="" />
              <p>
                urum asperiores, delectus adipisci ducimus dolores impedit quia
                quam cum natus, recusandae et sint commodi quisquam.
              </p>
              <div className="flex gap-2 mt-2">
                <Facebook
                  size={40}
                  className="bg-white text-black rounded-md p-2"
                />
                <Twitter
                  size={40}
                  className="bg-white text-black rounded-md p-2"
                />
                <Instagram
                  size={40}
                  className="bg-white text-black rounded-md p-2"
                />
                <Linkedin
                  size={40}
                  className="bg-white text-black rounded-md p-2"
                />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold my-4"> Pages</h2>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/About">About</Link>
                </li>
                <li>
                  <Link to="/Contect">Contect</Link>
                </li>
                <li>
                  <Link to="/FAQ">FAQ</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold my-4"> Ceatagrise</h2>
              <ul>
                <li>
                  <Link to="/">Monitoers</Link>
                </li>
                <li>
                  <Link to="/About">GPU'S</Link>
                </li>
                <li>
                  <Link to="/Contect">CPU'S</Link>
                </li>
                <li>
                  <Link to="/FAQ">Laptope's</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold my-4"> Ceatagrise</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Asperiores delectus provident dolor veritatis earum quae
                sapiente, quia nobis dolorem necessitatibus laboriosam, hic
                tempore soluta placeat?
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto text-center py-4 text-white">
        <p>copyright @copy online </p>
      </div>
    </footer>
  );
};

export default Footer;
