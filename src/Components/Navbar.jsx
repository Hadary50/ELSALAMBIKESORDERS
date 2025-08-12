import { useCart } from "./Context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#b30000" }}>
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home" style={{ fontSize: "1.5rem" }}>
          السلام بايكس
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <a className="nav-link" href="#products">
                المنتجات
              </a>
            </li>
            <li className="nav-item position-relative">
              <a className="nav-link" href="#cart">
                الكارت
              </a>
              {totalItems > 0 && (
                <span
                  className="badge bg-warning text-dark position-absolute"
                  style={{ top: 0, right: 0, transform: "translate(50%,-50%)" }}
                >
                  {totalItems}
                </span>
              )}
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">
                تواصل معنا
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
