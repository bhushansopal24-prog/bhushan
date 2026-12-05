import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from './CartSlice.jsx';
import { plants } from './data/plants.js';
import Navbar from './components/Navbar.jsx';

const categories = ['Air Purifying', 'Succulents', 'Easy Care'];

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const addedIds = new Set(cartItems.map(item => item.id));

  return <><Navbar /><main className="catalog-page">
    <div className="section-heading"><p className="eyebrow">FIND YOUR GREEN</p><h1>Plants for every space</h1><p>Bring home a little more nature.</p></div>
    {categories.map(category => <section className="plant-category" key={category}>
      <h2>{category}</h2>
      <div className="plant-grid">
        {plants.filter(plant => plant.category === category).map(plant => {
          const added = addedIds.has(plant.id);
          return <article className="plant-card" key={plant.id}>
            <img src={plant.image} alt={plant.name} loading="lazy" />
            <div className="plant-info"><span className="plant-tag">{plant.category}</span><h3>{plant.name}</h3><p>{plant.description}</p>
              <div className="plant-buy"><strong>₹{plant.price}</strong><button disabled={added} onClick={() => dispatch(addToCart(plant))}>{added ? 'Added ✓' : 'Add to Cart'}</button></div>
            </div>
          </article>;
        })}
      </div>
    </section>)}
  </main></>;
}