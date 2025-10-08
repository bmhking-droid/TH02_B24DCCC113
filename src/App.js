import { BrowserRouter, Routes, Route } from "react-router-dom";
import DieuHuong from "./Components/DieuHuong";
import Bai1 from "./Components/Bai1";
import Bai2 from "./Components/Bai2";
import Bai3 from "./Components/Bai3";
import CountryDetail from "./Components/CountryDetail";

function App() {
  return (
    <BrowserRouter>
      <DieuHuong />
      <Routes>
        <Route
          path="/"
          element={<h1 style={{ padding: "20px" }}>Home page</h1>}
        />

        <Route path="/bai1" element={<Bai1 />} />
        <Route path="/bai1/:name" element={<CountryDetail />} />
        <Route path="/bai2" element={<Bai2 />} />
        <Route path="/bai3" element={<Bai3 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
