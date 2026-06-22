import React, { useState } from "react";
import DrugInfo from './DrugInfo'


export default function StyledBarcodeInput() {
  const [code, setCode] = useState("");
  const [result,setresult]=useState("")
  const [message, setMessage] = useState("");
  const [drug, setDrug] = useState("");

 function handleChange(e) {
  setCode(e.target.value);
}

  async function handleSearch() {
    try{
    const response = await fetch(`http://localhost:5152/api/drug/${code}`);
     console.log(code)
      if (!response.ok) {
        
        const errorData = await response.json();
        setMessage(errorData.message); 
        
        return;
      }
      const data = await response.json();
      console.log(data)
      setresult(data)
      
      }
      
    catch(Error){
       setMessage("Sunucuya ulaşılamıyor");
      setresult(Error)
    }
    
  }
  

  const container = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "60vh",
    background: "#f3f4f6",
    fontFamily: "Arial, sans-serif",
  };

  const card = {
    background: "#fff",
    padding: "32px 28px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "420px",
    textAlign: "center",
  };

  const input = {
    width: "90%",
    padding: "12px 14px",
    fontSize: 16,
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "16px",
    outline: "none",
    transition: "border 0.2s",
  };

  const button = {
    width: "100%",
    padding: "12px 14px",
    fontSize: 16,
    background: code ? "#2563eb" : "#9ca3af",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: code ? "pointer" : "not-allowed",
    transition: "background 0.2s",
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={{ marginBottom: 12 }}>İlaç Barkod Sorgulama</h2>
        <p style={{ fontSize: 14, color: "#555", marginBottom: 20 }}>
          Barkodu girin veya barkodd okuyucu ile okutun
        </p>
        <input
          value={code}
          onChange={handleChange}
          placeholder="df9d3910-ddbf-4939-bff6-a5f4d15cc044"
          style={input}
          inputMode="numeric"
        />
        <button onClick={handleSearch} disabled={!code} style={button}>
          Ara
        </button>
        {message && <p style={{ color: "red" }}>{message}</p>}
      </div>
      
      <DrugInfo result={result} />
    </div>
    
  );
}
