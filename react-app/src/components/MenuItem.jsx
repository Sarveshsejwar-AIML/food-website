import { useCart } from '../context/CartContext.jsx';

export default function MenuItem({ item }) {
  const { add } = useCart();
  return (
    <article className="menu-card">
      <div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
      <div className="card-foot">
        <span className="price">{'$' + item.price.toFixed(2)}</span>
        <button type="button" className="btn" onClick={() => add(item)}>Add</button>
      </div>
    </article>
  );
}
