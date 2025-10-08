import React from "react";
import { Link } from "react-router-dom";

export default function DieuHuong() {
  return (
    <header
      style={{
        background: "#0078d7",
        padding: "10px 20px",
        marginBottom: "20px",
      }}
    >
      <nav
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Home
        </Link>
        <Link to="/bai1" style={{ color: "white", textDecoration: "none" }}>
          Bài 1
        </Link>
        <Link to="/bai2" style={{ color: "white", textDecoration: "none" }}>
          Bài 2
        </Link>
        <Link to="/bai3" style={{ color: "white", textDecoration: "none" }}>
          Bài 3
        </Link>
      </nav>
    </header>
  );
}
