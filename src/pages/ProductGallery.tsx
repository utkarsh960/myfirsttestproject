import React from 'react';
import axios from 'axios';
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";

const ProductGallery = () => {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    axios.get('/api/products')
     .then(response => {
        setProducts(response.data);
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

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background">
        <div className="text-foreground text-3xl font-bold mb-4">No Products</div>
        <div className="text-muted-foreground text-lg">Please check back later.</div>
        <Button className="mt-4" onClick={() => console.log('Button clicked')}>
          View More
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 bg-background p-4">
      {products.map((product: any) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGallery;