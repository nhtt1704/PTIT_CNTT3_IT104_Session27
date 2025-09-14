import React from "react";
import { Link, useParams } from "react-router-dom";

const posts = [
  { id: 1, title: "Bắt đầu với React", description: "Giới thiệu..." },
  { id: 2, title: "Sử dụng TailwindCSS", description: "Tailwind CSS..." },
  { id: 3, title: "React Router", description: "Điều hướng..." },
  { id: 4, title: "Quản lý state Redux", description: "Redux state..." },
  { id: 5, title: "Hooks React", description: "useState, useEffect..." },
];

export default function Posts() {
  const { id } = useParams<{ id?: string }>();
  const postId = id ? parseInt(id) : null;
  const selectedPost = postId ? posts.find((p) => p.id === postId) : null;

  const containerStyle: React.CSSProperties = {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    overflow: "hidden", 
    width: "100vw",
    margin: 0,
    padding: 0,
  };

  const sidebarStyle: React.CSSProperties = {
    width: "200px",
    backgroundColor: "#4e54c8",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "fixed" as const,
    top: 0,
    left: 0,
    height: "100vh",
    padding: "20px 0",
    boxSizing: "border-box", 
  };

  const headerStyle: React.CSSProperties = {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
  };

  const buttonStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#d3d3d3",
    color: "#4e54c8",
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: "10px",
    boxSizing: "border-box", 
  };

  const footerStyle: React.CSSProperties = {
    fontSize: "12px",
    textAlign: "center" as const,
  };

  const mainStyle: React.CSSProperties = {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: "20px",
    boxSizing: "border-box" as const,
    marginLeft: "200px",
    height: "100vh",
    overflow: "hidden", 
    maxWidth: "calc(100vw - 200px)", 
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "20px",
    marginBottom: "15px",
    color:"black"
  };

  const postContainerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
    maxHeight: "calc(100vh - 80px)", 
    overflow: "hidden", 
    width: "100%", 
  };

  const postStyle: React.CSSProperties = {
    backgroundColor: "white",
    padding: "6px", 
    borderRadius: "4px",
    border: "1px solid #ccc",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    width: "100%", 
    boxSizing: "border-box", 
  };

  const postTitleStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: "bold" as const,
    color: "#0056b3",
    marginBottom: "2px",
    overflow: "hidden", 
    textOverflow: "ellipsis", 
    whiteSpace: "nowrap", 
  };

  const postDescriptionStyle: React.CSSProperties = {
    fontSize: "12px",
    color: "#555",
    overflow: "hidden", 
    textOverflow: "ellipsis", 
    whiteSpace: "nowrap", 
  };

  const detailTitleStyle: React.CSSProperties = {
    fontSize: "20px",
    fontWeight: "bold" as const,
    marginBottom: "15px",
  };

  const detailContentStyle: React.CSSProperties = {
    color: "#333",
    fontSize: "14px",
    maxHeight: "calc(100vh - 150px)", 
    overflow: "hidden", 
  };

  return (
    <div style={containerStyle}>
      <aside style={sidebarStyle}>
        <div>
          <h2 style={headerStyle}>My Blog</h2>
          <Link to="/blog/posts" style={buttonStyle}>Posts</Link>
        </div>
        <footer style={footerStyle}>© 2025 My Blog</footer>
      </aside>

      <main style={mainStyle}>
        {!postId ? (
          <>
            <h2 style={titleStyle}>Danh sách bài viết</h2>
            <div style={postContainerStyle}>
              {posts.map((post) => (
                <div key={post.id} style={postStyle}>
                  <Link to={`/blog/posts/${post.id}`} style={postTitleStyle}>
                    {post.title}
                  </Link>
                  <p style={postDescriptionStyle}>{post.description}</p>
                </div>
              ))}
            </div>
          </>
        ) : selectedPost ? (
          <>
            <h2 style={detailTitleStyle}>My Blog</h2>
            <h2 style={detailTitleStyle}>{selectedPost.title}</h2>
            <p style={detailContentStyle}>
              {selectedPost.description} Đây là nội dung chi tiết với giải thích thêm. Nó cung cấp thông tin sâu hơn và hướng dẫn người dùng cách áp dụng.
            </p>
          </>
        ) : (
          <p style={{ color: "red" }}>Bài viết không tồn tại.</p>
        )}
      </main>
    </div>
  );
}