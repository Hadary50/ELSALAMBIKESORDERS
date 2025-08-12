import { useEffect, useState } from "react";
import { useCart } from "./Context/CartContext";
import ProductDetailsModal from "./ProductDetailsModal";
import Toast from "./Toast";

const API_BASE = "https://order-api-production-712a.up.railway.app";

export default function Shop() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const openDetails = (prod) => {
    setSelected(prod);
    setShowDetails(true);
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelected(null);
  };

  const handleAdd = (prod) => {
    addToCart({ id: prod.id, name: prod.name, price: prod.price });
    setToast({ show: true, message: `${prod.name} اتضاف للكارت` });
  };

  return (
    <>
      <Toast show={toast.show} message={toast.message} onClose={() => setToast((t) => ({ ...t, show: false }))} />
      <div className="container my-4">
        <h2 className="mb-3">المنتجات</h2>
        <div className="row g-3">
          {products.map((prod) => (
            <div key={prod.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm">
                {prod.images && prod.images[0] && (
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="card-img-top"
                    style={{ objectFit: "cover", height: 150 }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{prod.name}</h5>
                  <p className="card-text">السعر: {prod.price?.toLocaleString()} جنيه</p>
                  <div className="d-flex gap-2 mt-auto">
                    <button
                      className="btn btn-outline-primary flex-grow-1"
                      onClick={() => openDetails(prod)}
                    >
                      تفاصيل
                    </button>
                    <button className="btn btn-danger" onClick={() => handleAdd(prod)}>
                      إضافة
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProductDetailsModal
        product={selected}
        show={showDetails}
        onClose={closeDetails}
        onAdd={(p) => {
          handleAdd(p);
          closeDetails();
        }}
      />
    </>
  );
}
