import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop Dell XPS 13", price: 35000000, description: "Laptop." },
  { id: 2, name: "iPhone 14 Pro", price: 30000000, description: "Điện thoại ." },
  { id: 3, name: "Samsung Galaxy S22", price: 25000000, description: "Smartphone Android ." },
  { id: 4, name: "Tai nghe Sony WH-1000XM4", price: 7000000, description: "Tai nghe ." },
  { id: 5, name: "Apple Watch Series 8", price: 12000000, description: "Đồng hồ ." },
];

export function ProductList() {
  return (
    <div>
      <h1>Trang chi tiết sản phẩm</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - {p.price.toLocaleString()} VND
            <br />
            <Link to={`/products/${p.id}`}>Xem chi tiết</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { products };
