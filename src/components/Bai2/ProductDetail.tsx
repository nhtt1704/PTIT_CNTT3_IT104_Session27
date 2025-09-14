import { useParams, Link } from "react-router-dom";
import { products } from "./ProductList";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2>Sản phẩm không tồn tại.</h2>;
  }

  return (
    <div>
      <h1>Chi tiết sản phẩm</h1>
      <h2>{product.name}</h2>
      <p>Giá: {product.price.toLocaleString()} VND</p>
      <p>Mô tả: {product.description}. Đây là sản phẩm chất lượng cao, được nhiều người tin dùng.</p>
      <Link to="/products">Quay lại danh sách</Link>
    </div>
  );
}
