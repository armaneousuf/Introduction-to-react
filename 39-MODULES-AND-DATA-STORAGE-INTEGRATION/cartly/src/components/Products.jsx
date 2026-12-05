import { use, useState } from "react";
import Product from "./Product";

export default function Products({ fetchProducts }) {
  const products = use(fetchProducts);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const filteredProduct = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  function handleCart(product) {
    setCart((prevCart) => {
      const itemExists = prevCart.some((item) => item.id === product.id);
      if (itemExists) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  const cards = filteredProduct.map((product) => {
    return (
      <Product key={product.id} product={product} handleCart={handleCart} />
    );
  });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main>
      <h2>There are {products.length} products available</h2>
      <p>Cart: {totalItems}</p>
      <div className="search-box">
        <label htmlFor="search">Search products</label>
        <input
          type="text"
          id="search"
          placeholder="Type a product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {filteredProduct.length === 0 && (
        <p className="unmatched-product">Nothing found</p>
      )}
      <div className="grid">{cards}</div>
    </main>
  );
}
