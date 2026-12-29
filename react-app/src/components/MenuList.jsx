import { useState } from 'react';
import { categories, menu } from '../data/menu.js';
import MenuItem from './MenuItem.jsx';

export default function MenuList() {
  const [category, setCategory] = useState('all');
  const visible = category === 'all' ? menu : menu.filter((item) => item.category === category);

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
