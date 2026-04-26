import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function Header() {
  return (
    <header className="bg-card py-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-foreground hover:text-primary transition-all duration-200">
          IT Cosmetics
        </Link>
        <button className="bg-primary text-white hover:bg-primary-dark transition-all duration-200 rounded-lg py-2 px-4">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </nav>
    </header>
  );
}

export default Header;