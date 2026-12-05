import { use, useState } from "react";
import Product from "./Product";

export default function Products({ fetchProducts }) {
  const products = use(fetchProducts);
  const [search, setSearch] = useState("");
  const filteredProduct = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  const cards = filteredProduct.map((product) => {
    return <Product key={product.id} product={product} />
  })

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
      <div className="grid">{cards}</div>
    </main>
  );
}
