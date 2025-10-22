import React, { useEffect, useState } from "react";

function PageProducts({ cartItems, setCartItems }) {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/fragrances")
      .then((res) => res.json())
      .then((data) => {
        setPerfumes(data.products); 
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product) => {
    
    setCartItems([...cartItems, product]);
  };

  if (loading) return <h3 className="text-center mt-5">Loading products...</h3>;
  if (!perfumes.length) return <h3 className="text-center mt-5">No products found</h3>;

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">RoyalBlend Products</h2>
      <div className="row">
        {perfumes.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100">
              <img
                src={p.thumbnail} 
                className="card-img-top"
                alt={p.title}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text">₹{p.price}</p>
                <button
                  className="btn btn-primary mt-auto"
                  onClick={() => handleAddToCart(p)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PageProducts;
