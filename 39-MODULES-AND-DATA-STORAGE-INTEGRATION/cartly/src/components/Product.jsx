import { use } from "react";

export default function Product({ fetchProducts }) {
  const product = use(fetchProducts);
  console.log(product)
}
