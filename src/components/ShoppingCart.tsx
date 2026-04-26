import React from 'react';
import ProductCard from "@/components/ProductCard";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

const ShoppingCart: React.FC = () => {
  return (
    <div className="bg-card border-border rounded-2xl p-4 shadow-md">
      <h2 className="text-foreground text-lg font-bold mb-2">Shopping Cart</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <ProductCard product={{ id: 1, name: 'Product 1', description: 'Description 1', price: 10.99 }} />
        <ProductCard product={{ id: 2, name: 'Product 2', description: 'Description 2', price: 9.99 }} />
        <ProductCard product={{ id: 3, name: 'Product 3', description: 'Description 3', price: 12.99 }} />
      </div>
    </div>
  );
};

export default ShoppingCart;