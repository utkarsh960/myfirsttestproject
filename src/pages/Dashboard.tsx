import { NavLink } from 'react-router-dom';
import Button from '@/components/ui/Button';
import ShoppingCart from "@/components/ShoppingCart";

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background">
      <h1 className="text-foreground text-3xl font-bold mb-4">Dashboard</h1>
      <Button className="mb-4" onClick={() => console.log('Button clicked')}>
        View Products
      </Button>
      <NavLink to="/products" className="text-primary hover:text-primary-dark">
        Go to Products
      </NavLink>
      <ShoppingCart />
    </div>
  );
};

export default Dashboard;