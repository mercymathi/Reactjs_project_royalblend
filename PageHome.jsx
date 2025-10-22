import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PageHome() {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/fragrances")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch perfumes");
        return res.json();
      })
      .then((data) => {
        setPerfumes((data.products || []).slice(0, 4));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError("Unable to load featured perfumes right now.");
        setLoading(false);
      });
  }, []);

  const fallbackImage = (id) => `https://picsum.photos/seed/royalblend-${id}/500/500`;

  return (
    <div>
      
      <div
        className="text-center text-light d-flex align-items-center justify-content-center"
        style={{
          height: "65vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503342452485-86f7b7c4be0d?auto=format&fit=crop&w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-dark bg-opacity-60 p-4 rounded-3">
          <h1 className="display-4 fw-bold">RoyalBlend Perfumes</h1>
          <p className="lead">Timeless scents crafted for your signature moments.</p>
          <Link to="/products" className="btn btn-light btn-lg mt-3">View Collection</Link>
        </div>
      </div>

      
      <div className="container my-5">
        <h2 className="text-center mb-4">✨ Featured Perfumes</h2>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-dark" role="status" />
            <p className="mt-3">Loading featured perfumes...</p>
          </div>
        )}

        {error && <div className="alert alert-danger text-center">{error}</div>}

        {!loading && !error && (
          <div className="row">
            {perfumes.map((p) => (
              <div key={p.id} className="col-sm-6 col-md-3 mb-4 d-flex align-items-stretch">
                <div className="card shadow-sm w-100">
                  <img
                    src={p.thumbnail || p.images?.[0] || fallbackImage(p.id)}
                    alt={p.title}
                    className="card-img-top p-3"
                    style={{ height: 220, objectFit: "cover", borderRadius: 8 }}
                    onError={(e) => { e.currentTarget.src = fallbackImage(p.id); }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title">{p.title}</h6>
                    <p className="text-muted small mb-2">{(p.description || "").slice(0, 60)}...</p>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <strong className="text-success">₹{(p.price * 80).toFixed(2)}</strong>
                      <Link to="/products" className="btn btn-sm btn-dark">Shop</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PageHome;
