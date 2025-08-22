import { Link } from 'react-router-dom';
import { FaBalanceScale } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <FaBalanceScale className="text-blue-600 text-2xl" />
            <span className="text-xl font-bold text-gray-900">LegalAI</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600">About</Link>
            <Link to="/services" className="text-gray-600 hover:text-blue-600">Services</Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600">Contact</Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-gray-600 hover:text-blue-600">Login</Link>
            <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            <Link to="/chat" className="btn btn-primary">
              Ask a Question
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header; 