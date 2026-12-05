import { use } from "react";

export default function Product({ fetchProducts }) {
  const products = use(fetchProducts);

  return (
    <>
      <h2>There are {products.length} products available</h2>
      <div className="grid">
        {products.map(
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
    </>
  );
}
