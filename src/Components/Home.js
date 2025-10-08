import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Chào mừng bạn đến với Website</h1>
      <p>Chọn bài tập bạn muốn xem:</p>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        <li style={{ margin: "10px 0" }}>
          <Link
            to="/bai1"
            style={{
              textDecoration: "none",
              color: "#0078d7",
              fontSize: "18px",
            }}
          >
            👉 Bài 1: Tra cứu Quốc gia
          </Link>
        </li>
        <li style={{ margin: "10px 0" }}>
          <Link
            to="/bai2"
            style={{
              textDecoration: "none",
              color: "#0078d7",
              fontSize: "18px",
            }}
          >
            👉 Bài 2
          </Link>
        </li>
        <li style={{ margin: "10px 0" }}>
          <Link
            to="/bai3"
            style={{
              textDecoration: "none",
              color: "#0078d7",
              fontSize: "18px",
            }}
          >
            👉 Bài 3
          </Link>
        </li>
      </ul>
    </div>
  );
}
