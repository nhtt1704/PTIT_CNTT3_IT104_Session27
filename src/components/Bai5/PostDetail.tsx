import { useParams } from "react-router-dom";

const posts = [
  { id: 1, title: "Bắt đầu với React", content: "React là một thư viện JavaScript phổ biến để xây dựng giao diện người dùng. Với React, bạn có thể tạo các component tái sử dụng, dễ bảo trì và mở rộng." },
  { id: 2, title: "Sử dụng TailwindCSS", content: "TailwindCSS là framework CSS utility-first giúp bạn viết CSS nhanh hơn. Bạn có thể sử dụng các class sẵn có để tạo layout, style mà không cần viết CSS thủ công." },
  { id: 3, title: "Giới thiệu về React Router", content: "React Router DOM cho phép bạn quản lý điều hướng trong ứng dụng React. Bạn có thể định nghĩa các route và điều hướng dễ dàng giữa các trang." },
  { id: 4, title: "Quản lý state với Redux", content: "Redux giúp quản lý state tập trung trong ứng dụng React. Nó hoạt động dựa trên concept store, reducer và action để cập nhật dữ liệu." },
  { id: 5, title: "Hooks trong React", content: "Hooks như useState, useEffect giúp bạn quản lý state và lifecycle trong function component. Đây là tính năng mạnh mẽ thay thế class component." },
];

export function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p style={{ color: "red" }}>Bài viết không tồn tại.</p>;

  const contentStyle = {
    padding: "20px",
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: "bold" as const,
    marginBottom: "20px",
  };

  const textStyle = {
    color: "#333",
  };

  return (
    <div style={contentStyle}>
      <h2 style={titleStyle}>{post.title}</h2>
      <p style={textStyle}>{post.content}</p>
    </div>
  );
}