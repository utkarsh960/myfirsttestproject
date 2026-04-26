import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";

const ShoppingCart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/cart')
     .then(response => {
        setCart(response.data);
        setLoading(false);
      })
     .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background">
        <div className="skeleton w-64 h-64 bg-muted rounded-2xl" />
        <div className="skeleton w-64 h-10 bg-muted rounded-2xl mt-4" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background">
        <div className="text-foreground text-3xl font-bold mb-4">Error</div>
        <div className="text-muted-foreground text-lg">{error}</div>
        <Button className="mt-4" onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background">
        <div className="text-foreground text-3xl font-bold mb-4">No Items</div>
        <div className="text-muted-foreground text-lg">Please add items to your cart.</div>
        <Button className="mt-4" onClick={() => console.log('Button clicked')}>
          View Products
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 bg-background p-4">
      {cart.map((item: any) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};

export default ShoppingCart;