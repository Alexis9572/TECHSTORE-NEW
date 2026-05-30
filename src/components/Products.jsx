import products from "../data/products";
import { useState } from "react";

function Products({ cart, setCart }) {

  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    const newCart = cart.filter((_, i) => i !== indexToRemove);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="productos" className="container py-5">

      <h2 className="text-center mb-4">
        Productos Destacados
      </h2>

      {/* BUSCADOR */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* CONTADOR */}
      <h5 className="mb-3">
        <i className="bi bi-cart"></i> Productos en carrito: {cart.length}
      </h5>

      {/* CARRITO */}
      {cart.length > 0 && (
        <div className="mb-4 p-3 border rounded bg-light">

          <h5>
            <i className="bi bi-bag"></i> Carrito de compras
          </h5>

          <ul className="list-group">
            {cart.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {item.name} - S/ {item.price}

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(index)}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-3 p-2 bg-white border rounded">
            <h5 className="mb-0">
              <i className="bi bi-cash"></i> Total: S/ {total}
            </h5>
          </div>

        </div>
      )}

      {/* PRODUCTOS */}
      <div className="row">
        {products
          .filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((product) => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card h-100 shadow">

                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  onClick={() => setSelectedProduct(product)}
                  style={{ cursor: "pointer" }}
                />

                <div className="card-body">

                  <h5>{product.name}</h5>

                  <p className="fw-bold">
                    S/ {product.price}
                  </p>

                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart(product)}
                  >
                    <i className="bi bi-cart-plus"></i> Agregar
                  </button>

                </div>

              </div>
            </div>
          ))}
      </div>

      {/* MODAL */}
      {selectedProduct && (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center">

          <div className="bg-white p-4 rounded" style={{ width: "400px" }}>

            <img
              src={selectedProduct.image}
              className="img-fluid mb-3"
              alt={selectedProduct.name}
            />

            <h5>{selectedProduct.name}</h5>

            <p className="fw-bold">
              S/ {selectedProduct.price}
            </p>

            <button
              className="btn btn-primary me-2"
              onClick={() => addToCart(selectedProduct)}
            >
              <i className="bi bi-cart-plus"></i> Agregar
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => setSelectedProduct(null)}
            >
              <i className="bi bi-x-lg"></i> Cerrar
            </button>

          </div>

        </div>
      )}

    </section>
  );
}

export default Products;