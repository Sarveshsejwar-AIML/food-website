import { useState } from 'react';
import { api } from '../api.js';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const [open, setOpen] = useState(false);
  const { items, count, total, remove, clear } = useCart();
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function placeOrder() {
    setSending(true);
    setStatus('');
    try {
      const order = await api('/orders', { items: items.map(({ id, qty }) => ({ id, qty })) });
      clear();
      setStatus('Order #' + order.id + ' placed!');
    } catch {
      setStatus('Could not place the order. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="cart">
      <button
        type="button"
        className="cart-toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {'Order (' + count + ')'}
      </button>
      {open && (
        <div className="cart-panel">
          <h3>Your order</h3>
          {items.length === 0 ? (
            <p>Your order is empty.</p>
          ) : (
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <span>{item.qty + ' x ' + item.name}</span>
                  <span>
                    {'$' + (item.qty * item.price).toFixed(2)}{' '}
                    <button type="button" className="link-btn" onClick={() => remove(item.id)}>
                      remove
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p>
            <strong>{'Total: $' + total.toFixed(2)}</strong>
          </p>
          {items.length > 0 && (
            <button type="button" className="btn" onClick={placeOrder} disabled={sending}>
              {sending ? 'Placing...' : 'Place order'}
            </button>
          )}
          {status && <p role="status">{status}</p>}
          {items.length > 0 && (
            <button type="button" className="link-btn" onClick={clear}>
              Clear order
            </button>
          )}
        </div>
      )}
    </div>
  );
}
