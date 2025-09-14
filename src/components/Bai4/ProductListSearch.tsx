import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { products } from "../Bai4/Product";

export function ProductListSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchValue = searchParams.get("search") || "";
  const [keyword, setKeyword] = useState(searchValue);

  useEffect(() => {
    setKeyword(searchValue);
  }, [searchValue]);

  const handleSearch = () => {
    if (keyword) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Nhập từ khóa..."
      />
      <button onClick={handleSearch}>Search</button>

      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> - {p.price.toLocaleString()} VND
          </li>
        ))}
      </ul>
    </div>
  );
}
