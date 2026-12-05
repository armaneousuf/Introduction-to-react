export default function Product({product, handleCart}) {
  const { id, name, category, price, rating, inStock, image } = product
  return (
    <>
      <div key={id} className="card">
        <img src={image} alt={name} />
        <h3>{name}</h3>
        <p>{category}</p>
        <p className="price">${price}</p>
        <p>⭐ {rating}</p>
        <span className={`badge ${inStock ? "in" : "out"}`}>
          {inStock ? "In stock" : "Out of stock"}
        </span>
        <button onClick={() => {handleCart(product)}} className="cart-btn">Add to cart</button>
      </div>
    </>
  );
}
