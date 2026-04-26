import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react-native';

function Home() {
  return (
    <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12">
      <h1 className="text-3xl font-bold mb-4">Welcome to IT Cosmetics</h1>
      <p className="text-lg mb-6">Discover our range of beauty products</p>
      <Link to="/products" className="bg-primary text-white hover:bg-primary-dark transition-all duration-200 rounded-lg py-2 px-4">
        <ShoppingBag size={24} />
        Shop Now
      </Link>
    </div>
  );
}

export default Home;