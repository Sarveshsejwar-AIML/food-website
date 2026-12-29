export default function Header({ children }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="#top">Tasty Bites</a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#menu">Menu</a>
          <a href="#reservations">Reservations</a>
          <a href="#reviews">Reviews</a>
        </nav>
        <div className="header-actions">{children}</div>
      </div>
    </header>
  );
}
