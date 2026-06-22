import React, { useState } from "react";
import "./Login.css";

export default function LoginForm({onLogin}) {
  const [Username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message,setMessage]=useState("")
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log({ Username, password });
    
     try {
    const response = await fetch("http://localhost:5152/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Username, password }),
     
    });

    if (!response.ok) {
      const text = await response.text(); // JSON olmayan hataları yakala
      setMessage(text);
      return;
    }

    const data = await response.json();
    console.log(data);

    // Backend mesajını objeden alıyoruz
    if (data) {
      onLogin(true);  // login başarılı → dashboard göster
    } else {
      setMessage(data.message || "Giriş Başarısız");
    }
  } catch (error) {
    setMessage("Sunucuya Bağlanılamıyor.");
    console.log(error);
  }
  }

  return (
    <div> 
      <div className="login-container">
      <h2>Hesabınıza Giriş</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>Kullanıcı Adı</label>
        <input
          type="Username"
          value={Username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Şifre</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="show-hide-btn"
          >
            {showPassword ? "👀" : "🙈"}
          </button>
        </div>

        <button type="submit" className="login-btn">
          Giriş Yap
        </button>
          {message && <p style={{ color: "red" }}>{message}</p>}
        </form>
      </div>
    </div>
  );
}
