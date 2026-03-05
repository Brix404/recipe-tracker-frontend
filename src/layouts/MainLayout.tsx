import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  children: ReactNode;
}

export default function MainLayout({ children }: Props) {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
  <h2 className="logo">Recipe Notes</h2>

  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/recipes">Recipes</Link>
    <Link to="/categories">Categories</Link>
    <Link to="/favorites">Favorites</Link>
    <Link to="/about">About</Link>
  </div>
</nav>

      {/* Content */}
      <main style={{ padding: "40px" }}>{children}</main>

      {/* Footer */}
      <footer style={footerStyle}>
        © 2026 Recipe Notes. All rights reserved.
      </footer>
    </div>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "20px 40px",
  backgroundColor: "#f8f8f8",
  borderBottom: "1px solid #ddd",
};

const footerStyle = {
  textAlign: "center" as const,
  padding: "20px",
  marginTop: "40px",
  borderTop: "1px solid #ddd",
};