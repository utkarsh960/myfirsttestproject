import * as React from 'react';
import Button from "@/components/ui/Button";
import { AiOutlineShoppingCart } from 'lucide';

interface Product {
  name: string;
  description: string;
  price: number;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="bg-card border-border rounded-2xl p-4 shadow-md">
      <h2 className="text-foreground text-lg font-bold mb-2">{product.name}</h2>
      <p className="text-muted-foreground text-sm">{product.description}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="text-foreground text-lg font-bold">${product.price}</span>
        <Button className="ml-4" onClick={() => console.log('Button clicked')}>
          <AiOutlineShoppingCart size={20} className="mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;