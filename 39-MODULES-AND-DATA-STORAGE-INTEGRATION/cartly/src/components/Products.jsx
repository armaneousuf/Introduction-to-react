import { use, useState } from "react";

export default function Product({ fetchProducts }) {
  const products = use(fetchProducts);
  const [search, setSearch] = useState("");
  const filteredProduct = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main>
      <h2>There are {products.length} products available</h2>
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
      {filteredProduct.length === 0 && <p className="unmatched-product">Nothing found</p>}
      {
        <div className="grid">
          {filteredProduct.map(
            ({ id, name, category, price, rating, inStock, image }) => (
              <div key={id} className="card">
                <img src={image} alt={name} />
                <h3>{name}</h3>
                <p>{category}</p>
                <p className="price">${price}</p>
                <p>⭐ {rating}</p>
                <span className={`badge ${inStock ? "in" : "out"}`}>
                  {inStock ? "In stock" : "Out of stock"}
                </span>
              </div>
            ),
          )}
        </div>
      }
    </main>
  );
}
