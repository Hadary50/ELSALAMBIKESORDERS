import { useState } from "react";
import { useCart } from "./Context/CartContext";

const API_BASE = "https://order-api-production-712a.up.railway.app";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [status, setStatus] = useState({ loading: false, message: "", error: false });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOrder = async () => {
    if (!customer.name || !customer.phone || !customer.address || cart.length === 0) {
      setStatus({ loading: false, message: "اكمل البيانات وحط منتج في الكارت.", error: true });
      return;
    }
    setStatus({ loading: true, message: "", error: false });

    try {
      const res = await fetch(`${API_BASE}/api/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: customer.name,
          phone: customer.phone,
          address: customer.address,
          items: cart.map((i) => ({ id: i.id, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ loading: false, message: "تم الطلب .", error: false });
        clearCart();
      } else {
        setStatus({ loading: false, message: data.message || "حصل خطأ.", error: true });
      }
    } catch (e) {
      setStatus({ loading: false, message: "فشل الاتصال بالسيرفر.", error: true });
    }
  };

  return (
    <div className="container my-4">
      <h3>السلة </h3>
      {cart.length === 0 && <p>من فضلك اضف منتجات </p>}
      {cart.map((item) => (
        <div key={item.id} className="d-flex align-items-center mb-2 gap-2">
          <div style={{ flex: 1 }}>
            <strong>{item.name}</strong> - {item.price.toLocaleString()} جنيه ×
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
              style={{ width: 60, marginLeft: 8 }}
            />
          </div>
          <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>
            حذف
          </button>
        </div>
      ))}
      <p className="text-danger">
        <strong> الاجمالي : </strong> {total.toLocaleString()} جنيه
      </p>

      <h4>بيانات العميل</h4>
      <div className="row g-2">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder=" من فضل ادخل الاسم "
            value={customer.name}
            onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
          />
        </div>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="من فضلك ادخل رقم الهاتف "
            value={customer.phone}
            onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
          />
        </div>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="من فضلك ادخل العنوان "
            value={customer.address}
            onChange={(e) => setCustomer((c) => ({ ...c, address: e.target.value }))}
          />
        </div>
      </div>

      <div className="mt-3">
        <button className="btn btn-success" disabled={status.loading} onClick={handleOrder}>
          {status.loading ? "جاري الإرسال..." : "إرسال الطلب"}
        </button>
      </div>

      {status.message && (
        <div className={`alert  mt-2  ${status.error ? "alert-danger" : "alert-success"}`}>
          {status.message}
        </div>
      )}
    </div>
  );
}
