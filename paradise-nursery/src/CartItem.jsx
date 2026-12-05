import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { decreaseQuantity, increaseQuantity, removeFromCart, selectCartItems, selectCartTotal } from './CartSlice.jsx';
import Navbar from './components/Navbar.jsx';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return <><Navbar /><main className="cart-page">
    <div className="section-heading"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping Cart</h1></div>
    {items.length === 0 ? <div className="empty-cart"><h2>Your cart is waiting to bloom.</h2><p>Add a plant to get started.</p><Link className="primary-button" to="/plants">Continue Shopping</Link></div> :
      <><div className="cart-list">{items.map(item => <article className="cart-item" key={item.id}>
        <img src={item.image} alt={item.name} />
        <div className="cart-item-details"><h3>{item.name}</h3><p>Unit price: ₹{item.price}</p><strong>Item total: ₹{item.price * item.quantity}</strong></div>
        <div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} disabled={item.quantity === 1} onClick={() => dispatch(decreaseQuantity(item.id))}>−</button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(increaseQuantity(item.id))}>+</button></div>
        <button className="remove-button" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
      </article>)}</div>
      <div className="cart-summary"><h2>Cart total: ₹{total}</h2><button onClick={() => window.alert('Checkout Coming Soon!')}>Checkout</button><Link className="secondary-button" to="/plants">Continue Shopping</Link></div></>}
  </main></>;
}