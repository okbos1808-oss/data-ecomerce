import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      const user = response.data.user;
      localStorage.setItem("user", JSON.stringify(user));
      alert(response.data.msg || "Login berhasil!");
      navigate("/products");
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.msg || "Login gagal, periksa kembali data Anda.");
    }
  };

  const [hover, setHover] = useState(false);

  // 💜 Tema ungu keren
  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #1a0029, #3b0066, #6a0dad)",
      color: "white",
      fontFamily: "'Poppins', sans-serif",
    },
    card: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(15px)",
      borderRadius: "20px",
      padding: "2.5rem",
      width: "380px",
      boxShadow: "0 8px 32px rgba(106, 13, 173, 0.4)",
      animation: "fadeIn 0.8s ease",
      border: "1px solid rgba(255, 255, 255, 0.15)",
    },
    title: {
      textAlign: "center",
      marginBottom: "1.5rem",
      fontSize: "1.9rem",
      fontWeight: "600",
      color: "#e0b3ff",
      letterSpacing: "1px",
      textShadow: "0 0 10px rgba(170, 0, 255, 0.5)",
    },
    formGroup: {
      marginBottom: "1.3rem",
    },
    label: {
      display: "block",
      marginBottom: "0.4rem",
      fontSize: "0.9rem",
      color: "#cba0ff",
    },
    input: {
      width: "100%",
      padding: "0.7rem",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      backgroundColor: "rgba(255, 255, 255, 0.12)",
      color: "#fff",
      fontSize: "0.95rem",
      transition: "0.3s",
    },
    button: {
      width: "100%",
      padding: "0.8rem",
      borderRadius: "10px",
      background: "linear-gradient(90deg, #7f00ff, #e100ff)",
      border: "none",
      color: "white",
      fontWeight: "600",
      cursor: "pointer",
      transition: "0.3s",
      letterSpacing: "0.5px",
      marginTop: "0.5rem",
      boxShadow: hover
        ? "0 0 20px rgba(190, 0, 255, 0.8)"
        : "0 0 10px rgba(170, 0, 255, 0.4)",
      transform: hover ? "scale(1.03)" : "scale(1)",
    },
    linkText: {
      textAlign: "center",
      marginTop: "1.2rem",
      fontSize: "0.9rem",
      color: "#d9b3ff",
    },
    link: {
      color: "#b366ff",
      textDecoration: "none",
      fontWeight: "600",
      transition: "0.3s",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔮 Login Akun</h2>

        <form onSubmit={handleLogin}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              placeholder="Masukkan email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Masukkan password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            ⚡ Masuk Sekarang
          </button>

          <p style={styles.linkText}>
            Belum punya akun?{" "}
            <Link to="/register" style={styles.link}>
              Daftar
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
