import React from "react";
import { Link } from "react-router-dom";

export default function CountryCard({ country }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center",
        backgroundColor: "#fff",
      }}
    >
      <img
        src={country.flags.png}
        alt={`${country.name.common} flag`}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px 8px 0 0",
        }}
      />
      <h3 style={{ marginTop: "10px" }}>{country.name.common}</h3>
      <p>Region: {country.region}</p>
      <p>Population: {country.population.toLocaleString()}</p>
      <Link
        to={`/bai1/${country.name.common}`}
        style={{ textDecoration: "none", color: "#0078d7" }}
      >
        Xem chi tiết
      </Link>
    </div>
  );
}
