'use client'

type Product = {
  id: number
  title: string
  price: number
  image: string
}

export default function ProductCard({ product }: { product: Product }) {
  const handleAddToCart = () => {
    alert(`Added ${product.title} to cart`)
  }

  return (
    <div
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        padding: '16px',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}
    >
      {/* รูป */}
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: '100%',
          height: '180px',
          objectFit: 'contain'
        }}
      />

      {/* ชื่อ */}
      <h3
        style={{
          fontSize: '14px',
          margin: 0,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}
      >
        {product.title}
      </h3>

      {/* ราคา + ปุ่ม บรรทัดเดียวกัน */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <span
          style={{
            fontWeight: 'bold',
            fontSize: '16px'
          }}
        >
          ${product.price}
        </span>

        <button
          onClick={handleAddToCart}
          style={{
            backgroundColor: '#4f46e5',
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}