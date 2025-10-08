import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Bai2() {
  const [base, setBase] = useState("USD");
  const [target, setTarget] = useState("VND");
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);

  useEffect(() => {
    axios
      .get(`https://open.er-api.com/v6/latest/${base}`)
      .then((res) => {
        if (res.data && res.data.rates) {
          setRates(res.data.rates);
        } else {
          alert("Không tìm thấy loại tiền tệ này!");
          setRates({});
        }
      })
      .catch((err) => console.log(err));
  }, [base]);

  const handleConvert = () => {
    if (rates[target]) {
      setResult((amount * rates[target]).toFixed(2));
    } else {
      setResult(null);
      alert("Không tìm thấy đơn vị đích!");
    }
  };

  const currencies = Object.keys(rates);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quy đổi tiền tệ</h2>

      <div style={{ marginBottom: "20px" }}>
        <label>
          <b>Đơn vị gốc:</b>{" "}
        </label>
        <select
          value={base}
          onChange={(e) => setBase(e.target.value)}
          style={{ padding: "10px", marginRight: "20px" }}
        >
          {currencies.map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>

        <label>
          <b>Đơn vị đích:</b>{" "}
        </label>
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          style={{ padding: "10px", marginRight: "20px" }}
        >
          {currencies.map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>

        <label>
          <b>Số tiền:</b>{" "}
        </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={{ padding: "10px", width: "120px", marginRight: "20px" }}
        />

        <button
          onClick={handleConvert}
          style={{
            padding: "10px 20px",
            backgroundColor: "#0078d7",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Quy đổi
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {result && (
          <h3>
            {amount} {base} = <span style={{ color: "blue" }}>{result}</span>{" "}
            {target}
          </h3>
        )}
      </div>
    </div>
  );
}
