import { Suspense } from 'react'
import './App.css'
import Product from './components/Products'

async function getProducts() {
  const res = await fetch('../public/products.json')
  return res.json()
}

const fetchProducts = getProducts()

function App() {

  return (
   <>
   <Suspense fallback={<p>Data are loading</p>}>
    <Product fetchProducts={fetchProducts} />
   </Suspense>
   </>
  )
}

export default App
