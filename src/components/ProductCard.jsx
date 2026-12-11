export default function ProductCard({ product }) {
  return <article className="product-card reveal">
    {product.soldOut && <span className="sold-out">SOLD OUT</span>}
    <a className="product-image" href="#signature" aria-label={`${product.name} 상세 보기`}><img src={product.image} alt={product.name} loading="lazy" /></a>
    <div className="product-copy"><h3>{product.name}</h3><p className="price">{product.price}</p>
      {product.english && <p className="product-detail">{product.english}<br />{product.detail}</p>}
      {product.weight && <p className="weight">{product.weight}</p>}
      <a className="detail-link" href="#signature">상품 자세히 보기 <span>↗</span></a>
    </div>
  </article>;
}
