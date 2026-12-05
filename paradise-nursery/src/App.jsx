import { Routes, Route, Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import Navbar from './components/Navbar.jsx';

function Home() {
  return <><Navbar /><main className="hero">
    <div className="hero-content"><span className="hero-kicker"><Leaf size={17}/> GROW A HAPPIER HOME</span><h1>Paradise Nursery</h1><p>Make room for nature. Discover beautiful houseplants that bring fresh energy and calm to every corner of your home.</p><Link className="hero-button" to="/plants">Get Started <ArrowRight size={18}/></Link></div>
  </main><AboutUs /></>;
}

export default function App() {
  return <Routes><Route path="/" element={<Home />} /><Route path="/plants" element={<ProductList />} /><Route path="/cart" element={<CartItem />} /><Route path="*" element={<Home />} /></Routes>;
}