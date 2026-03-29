import { Link, useLocation } from 'react-router-dom';
import { Briefcase, UserCircle, Menu, X, LogOut } from 'lucide-react';
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/70 dark:bg-gray-950/70 backdrop-blur-lg shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-blue-600 p-2 rounded-xl group-hover:bg-blue-700 transition-colors">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 mt-1">
              HireAI
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === '/' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-300'}`}>
              Home
            </Link>
            {(!user || user.role === 'candidate') && (
              <Link to="/candidate" className={`text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === '/candidate' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-300'}`}>
                Candidate Portal
              </Link>
            )}
            {(!user || user.role === 'recruiter') && (
              <Link to="/recruiter" className={`text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === '/recruiter' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-300'}`}>
                For Recruiters
              </Link>
            )}
            <div className="border-l border-gray-300 dark:border-gray-700 h-6 mx-2"></div>

            {user ? (
              <button
                onClick={logout}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5 font-medium text-sm"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            ) : (
              <Link to="/login" className="flex items-center space-x-2 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5 font-medium text-sm">
                <UserCircle className="h-5 w-5" />
                <span>Sign In</span>
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 pt-2 pb-6 space-y-4 shadow-xl">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">Home</Link>
          {(!user || user.role === 'candidate') && (
            <Link to="/candidate" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">Candidate Portal</Link>
          )}
          {(!user || user.role === 'recruiter') && (
            <Link to="/recruiter" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">For Recruiters</Link>
          )}
          {user ? (
            <button onClick={() => { setMobileMenuOpen(false); logout(); }} className="w-full text-left px-3 py-2 text-base font-medium bg-red-600 text-white rounded-md">
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium bg-blue-600 text-white rounded-md text-center">Sign In</Link>
          )}
        </div>
      )}
    </nav>
  );
}
