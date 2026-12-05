import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Sprout } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../CartSlice.jsx';

export default function Navbar() {
  const count = useSelector(selectCartCount);
  return <header className="navbar">
    <Link className="brand" to="/"><Sprout size={25} /> Paradise Nursery</Link>
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/plants">Plants</NavLink>
      <NavLink className="cart-link" to="/cart"><ShoppingCart size={19} /> Cart <span className="cart-count">{count}</span></NavLink>
    </nav>
  </header>;
}