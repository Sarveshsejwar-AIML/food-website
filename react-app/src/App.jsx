import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import MenuList from './components/MenuList.jsx';
import { CartProvider } from './context/CartContext.jsx';
import Cart from './components/Cart.jsx';

export default function App() {
  return (
    <CartProvider>
      <Header>
        <Cart />
      </Header>
      <main id="top" className="container">
        <section className="hero">
          <h1>Tasty Bites</h1>
          <p>Fresh, seasonal comfort food cooked from scratch every day.</p>
        </section>
        <MenuList />
      </main>
      <Footer />
    </CartProvider>
  );
}
