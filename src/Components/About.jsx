import React from "react";
import { ShoppingCart, ShieldCheck, Truck } from "lucide-react";

const About = () => {
  return (
    <div className="bg-gray-50">
      
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Us
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300">
            We are a modern e-commerce platform delivering high-quality tech
            products with trust, speed, and customer satisfaction.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Who We Are
            </h2>
            <p className="text-gray-600 mb-4">
              Our mission is to make premium technology accessible to everyone.
              We carefully curate products and work with trusted brands to
              ensure quality, reliability, and value.
            </p>
            <p className="text-gray-600">
              From laptops and GPUs to accessories, we focus on providing a
              smooth shopping experience backed by excellent customer support.
            </p>
          </div>

          {/* Image */}
          <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
            <span className="text-gray-500">Image / Illustration</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div className="p-6 shadow rounded-lg">
            <ShoppingCart size={40} className="mx-auto mb-4 text-gray-700" />
            <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
            <p className="text-gray-600">
              We offer only genuine and high-quality products from trusted
              brands.
            </p>
          </div>

          <div className="p-6 shadow rounded-lg">
            <Truck size={40} className="mx-auto mb-4 text-gray-700" />
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Quick and safe delivery so your products reach you on time.
            </p>
          </div>

          <div className="p-6 shadow rounded-lg">
            <ShieldCheck size={40} className="mx-auto mb-4 text-gray-700" />
            <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
            <p className="text-gray-600">
              Your transactions are protected with industry-standard security.
            </p>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Trusted by Thousands of Customers
        </h2>
        <p className="text-gray-300 max-w-xl mx-auto">
          Join our growing community and experience hassle-free online shopping.
        </p>
      </section>
    </div>
  );
};

export default About;
