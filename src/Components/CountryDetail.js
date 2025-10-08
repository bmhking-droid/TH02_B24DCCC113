import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function CountryDetail() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then((res) => setCountry(res.data[0]))
      .catch(() => setError("Không tìm thấy quốc gia này!"));
  }, [name]);

  if (error) return <h3 style={{ color: "red" }}>{error}</h3>;
  if (!country) return <h3>Đang tải...</h3>;

  const lang = country.languages
    ? Object.values(country.languages).join(", ")
    : "Không rõ";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => c.name)
        .join(", ")
    : "Không rõ";

  return (
    <div style={{ padding: "20px" }}>
      <h2>Chi tiết quốc gia: {country.name.common}</h2>
      <img
        src={country.flags.png}
        alt={`${country.name.common} flag`}
        style={{ width: "200px", borderRadius: "8px" }}
      />
      <p>
        <b>Tên chính thức:</b> {country.name.official}
      </p>
      <p>
        <b>Vùng:</b> {country.region}
      </p>
      <p>
        <b>Vùng con (subregion):</b> {country.subregion || "Không có"}
      </p>
      <p>
        <b>Thủ đô:</b> {country.capital ? country.capital[0] : "Không rõ"}
      </p>
      <p>
        <b>Dân số:</b> {country.population.toLocaleString()}
      </p>
      <p>
        <b>Diện tích:</b> {country.area.toLocaleString()} km²
      </p>
      <p>
        <b>Ngôn ngữ:</b> {lang}
      </p>
      <p>
        <b>Tiền tệ:</b> {currencies}
      </p>

      <Link to="/bai1" style={{ textDecoration: "none", color: "#0078d7" }}>
        ⬅ Quay lại
      </Link>
    </div>
  );
}
