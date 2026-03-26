import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';
import { CLINIC_NAME, PHONE_NUMBER } from '../constants';
import { auth } from '../firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User } from 'firebase/auth';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'New Patients', path: '/new-patients' },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Contact', path: '/contact' },
];

const ADMIN_EMAIL = "abdullahmusultan@gmail.com";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const isAdmin = user?.email === ADMIN_EMAIL;

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex flex-col">
            <span className={cn(
              "text-lg font-bold tracking-tight leading-tight",
              isScrolled ? "text-blue-900" : "text-blue-900"
            )}>
              {CLINIC_NAME}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-blue-600 font-semibold">
              General & Cosmetic Dentistry
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-blue-600",
                  location.pathname === link.path ? "text-blue-600" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            {isAdmin && (
              <Link
                to="/dashboard"
                className={cn(
                  "text-sm font-bold flex items-center space-x-1 transition-colors hover:text-blue-600",
                  location.pathname === '/dashboard' ? "text-blue-600" : "text-blue-900"
                )}
              >
                <LayoutDashboard size={16} />
                <span>Dashboard</span>
              </Link>
            )}

            <div className="flex items-center space-x-4">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              ) : (
                <button
                  onClick={handleLogin}
                  className="text-gray-500 hover:text-blue-600 transition-colors"
                  title="Admin Login"
                >
                  <LogIn size={20} />
                </button>
              )}
              
              <a
                href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`}
                className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-100 transition-colors"
              >
                <Phone size={16} />
                <span>{PHONE_NUMBER}</span>
              </a>
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Book Now
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            {user ? (
              <button onClick={handleLogout} className="text-gray-500"><LogOut size={20} /></button>
            ) : (
              <button onClick={handleLogin} className="text-gray-500"><LogIn size={20} /></button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 top-[70px] bg-white z-40 md:hidden transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col p-6 space-y-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-xl font-semibold transition-colors",
                location.pathname === link.path ? "text-blue-600" : "text-gray-800"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          {isAdmin && (
            <Link
              to="/dashboard"
              className={cn(
                "text-xl font-bold flex items-center space-x-2 transition-colors",
                location.pathname === '/dashboard' ? "text-blue-600" : "text-blue-900"
              )}
            >
              <LayoutDashboard size={24} />
              <span>Admin Dashboard</span>
            </Link>
          )}

          <div className="pt-6 border-t border-gray-100 flex flex-col space-y-4">
            <a
              href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`}
              className="flex items-center justify-center space-x-3 bg-blue-50 text-blue-700 p-4 rounded-xl font-bold"
            >
              <Phone size={20} />
              <span>{PHONE_NUMBER}</span>
            </a>
            <Link
              to="/contact"
              className="flex items-center justify-center space-x-3 bg-blue-600 text-white p-4 rounded-xl font-bold shadow-lg"
            >
              <Calendar size={20} />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
