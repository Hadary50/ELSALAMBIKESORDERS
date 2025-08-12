export default function ProductDetailsModal({ product, show, onClose, onAdd }) {
  if (!show || !product) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 8,
          maxWidth: 600,
          width: "100%",
          padding: 20,
          position: "relative",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            border: "none",
            background: "transparent",
            fontSize: 20,
            cursor: "pointer",
          }}
          aria-label="Close"
        >
          ×
        </button>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          <div style={{ flex: "1 1 200px" }}>
            {product.images && product.images[0] && (
              <img
                src={product.images[0]}
                alt={product.name}
                style={{
                  width: "100%",
                  objectFit: "cover",
                  borderRadius: 6,
                  maxHeight: 250,
                }}
              />
            )}
          </div>
          <div style={{ flex: "2 1 250px" }}>
            <h2 style={{ marginTop: 0 }}>{product.name}</h2>
            <p>{product.description || "لا يوجد وصف متاح للمنتج."}</p>
            <p>
              <strong>السعر:</strong> {product.price?.toLocaleString()} جنيه
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button
                className="btn btn-danger"
                onClick={() => {
                  onAdd(product);
                  onClose();
                }}
              >
                إضافة للكارت
              </button>
              <button className="btn btn-secondary" onClick={onClose}>
                إغلاق
              </button>
            </div>
          </div>
        </div>
        {product.images && product.images.length > 1 && (
          <div style={{ marginTop: 15, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {product.images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${product.name} ${i}`}
                style={{
                  width: 60,
                  height: 60,
                  objectFit: "cover",
                  border: "1px solid #ddd",
                  borderRadius: 4,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
