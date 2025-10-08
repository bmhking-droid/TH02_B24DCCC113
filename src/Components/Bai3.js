import React, { useState } from "react";
import axios from "axios";

export default function Bai3() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [selected, setSelected] = useState(null);

  const handleSearch = () => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&s=${search}`)
      .then((res) => setMovies(res.data.Search || []))
      .catch((err) => console.log(err));
  };

  const showDetails = (id) => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&i=${id}`)
      .then((res) => setSelected(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tìm kiếm phim</h2>
      <input
        type="text"
        placeholder="Nhập tên phim..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        onClick={handleSearch}
        style={{ marginLeft: "10px", padding: "10px 20px" }}
      >
        Tìm kiếm
      </button>

      {selected ? (
        <div style={{ marginTop: "20px" }}>
          <h3>
            {selected.Title} ({selected.Year})
          </h3>
          <img
            src={selected.Poster}
            alt={selected.Title}
            style={{ width: "200px" }}
          />
          <p>
            <b>Thể loại:</b> {selected.Genre}
          </p>
          <p>
            <b>Đạo diễn:</b> {selected.Director}
          </p>
          <p>
            <b>Nội dung:</b> {selected.Plot}
          </p>
          <button
            onClick={() => setSelected(null)}
            style={{ padding: "10px 20px" }}
          >
            Quay lại
          </button>
        </div>
      ) : (
        <div
          style={{
            marginTop: "20px",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              style={{ cursor: "pointer" }}
              onClick={() => showDetails(movie.imdbID)}
            >
              <img
                src={movie.Poster}
                alt={movie.Title}
                style={{ width: "100%" }}
              />
              <h4>
                {movie.Title} ({movie.Year})
              </h4>
              <button style={{ padding: "5px 10px" }}>Chi tiết</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
