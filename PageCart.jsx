import React from "react";

function PageCart({ cartItems, setCartItems }) {
  const handleRemove = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (!cartItems.length) return <h3 className="text-center mt-5">Cart is empty</h3>;

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Your Cart</h2>
      <div className="row">
        {cartItems.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card h-100">
              <img
                src={item.thumbnail}
                className="card-img-top"
                alt={item.title}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">₹{item.price}</p>
                <button
                  className="btn btn-danger mt-auto"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h4 className="text-end mt-4">Total: ₹{totalPrice}</h4>
    </div>
  );
}

export default PageCart;
