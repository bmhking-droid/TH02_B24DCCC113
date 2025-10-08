import React, { useEffect, useState } from "react";
import axios from "axios";
import CountryCard from "./CountryCard";

export default function Bai1() {
  const [countries, setCountries] = useState([]);
  const [seach, setSeach] = useState("");

  useEffect(() => {
    axios
      .get(
        "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region"
      )
      .then((res) => {
        setCountries(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []); // ✅ dependency đặt đúng chỗ

  const filtered = countries.filter((country) =>
    country.name.common.toLowerCase().includes(seach.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tra cứu quốc gia</h2>
      <input
        type="text"
        placeholder="Tìm quốc gia..."
        value={seach}
        onChange={(e) => setSeach(e.target.value)}
        style={{ padding: "10px", width: "250px", marginBottom: "20px" }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {filtered.map((country) => (
          <CountryCard key={country.name.common} country={country} />
        ))}
      </div>
    </div>
  );
}
