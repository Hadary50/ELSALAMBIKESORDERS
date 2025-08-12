import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Cart from "./Components/Cart";
import { CartProvider } from "./Components/Context/CartContext"; // المسار لازم يكون صح

function App() {
  return (
    <CartProvider>
      <Navbar />
      <section id="products" className="container py-5">
        <Home />
      </section>
      <section id="cart" className="container py-5">
        <Cart />
      </section>
    </CartProvider>
  );
}

export default App;
