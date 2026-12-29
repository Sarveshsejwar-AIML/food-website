import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { categories, menu } from '../data/menu.js';
import MenuItem from './MenuItem.jsx';

export default function MenuList() {
  const [category, setCategory] = useState('all');
  const [dishes, setDishes] = useState(menu);

  useEffect(() => {
    // If the backend is unreachable, the built-in menu stays on screen.
    api('/menu')
      .then((data) => Array.isArray(data) && setDishes(data))
      .catch(() => {});
  }, []);

  const visible = category === 'all' ? dishes : dishes.filter((item) => item.category === category);

  return (
    <section id="menu" aria-labelledby="menu-title">
      <h2 id="menu-title">Our menu</h2>
      <div className="filters" role="group" aria-label="Filter menu">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            className={name === category ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setCategory(name)}
          >
            {name.charAt(0).toUpperCase() + name.slice(1)}
          </button>
        ))}
      </div>
      <div className="menu-grid">
        {visible.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
