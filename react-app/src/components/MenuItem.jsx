export default function MenuItem({ item }) {
  return (
    <article className="menu-card">
      <div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
      <div className="card-foot">
        <span className="price">{'$' + item.price.toFixed(2)}</span>
      </div>
    </article>
  );
}
