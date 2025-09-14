import { Link, Outlet } from "react-router-dom";

export function BlogLayout() {
  const containerStyle = {
    display: "flex",
    flexDirection: "column" as const,
    height: "100vh",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle = {
    backgroundColor: "#4e54c8",
    color: "white",
    padding: "15px",
    textAlign: "center" as const,
  };

  const bodyStyle = {
    display: "flex",
    flex: 1,
  };

  const sidebarStyle = {
    width: "200px",
    backgroundColor: "#4e54c8",
    padding: "20px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    minHeight: "100vh",
  };

  const contentStyle = {
    flex: 1,
    padding: "20px",
    backgroundColor: "#f8f9fa",
  };

  const linkStyle = {
    textDecoration: "none",
    color: "white",
  };

  const ulStyle = {
    listStyle: "none",
    padding: 0,
  };

  const liStyle = {
    margin: "10px 0",
  };

  const footerStyle = {
    fontSize: "12px",
    textAlign: "center" as const,
    color: "#d3d3d3",
  };

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1>My Blog</h1>
      </header>
      <div style={bodyStyle}>
        <aside style={sidebarStyle}>
          <div>
            <nav>
              <ul style={ulStyle}>
                <li style={liStyle}>
                  <Link to="/blog/posts" style={linkStyle}>Posts</Link>
                </li>
              </ul>
            </nav>
          </div>
          <footer style={footerStyle}>© 2025 My Blog</footer>
        </aside>
        <main style={contentStyle}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}