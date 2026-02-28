import ProductCard from './ProductCard'

type Product = {
  id: number
  title: string
  price: number
  image: string
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch('https://fakestoreapi.com/products?limit=10', {
    cache: 'no-store'
  })

  return res.json()
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '20px' }}>
        Our Products
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '20px'
        }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}