import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        password,
      });
      alert("✅ Registrasi berhasil! Silakan login.");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.msg || "❌ Registrasi gagal");
      console.error("Register Error:", error);
    }
  };

  // 🎨 Gaya pink kehitaman
  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #1a001f, #3a003d, #ff66b2)",
      color: "#fff",
      fontFamily: "'Poppins', sans-serif",
    },
    card: {
      background: "rgba(30, 0, 30, 0.85)",
      padding: "2.5rem",
      borderRadius: "16px",
      boxShadow: "0 0 20px rgba(255, 102, 178, 0.3)",
      width: "360px",
      textAlign: "center",
      backdropFilter: "blur(10px)",
    },
    title: {
      marginBottom: "1.5rem",
      fontSize: "1.8rem",
      color: "#ff66b2",
      textShadow: "0 0 10px rgba(255, 102, 178, 0.7)",
    },
    formGroup: {
      marginBottom: "1rem",
      textAlign: "left",
    },
    label: {
      display: "block",
      marginBottom: "0.4rem",
      color: "#ffb3d9",
      fontWeight: "500",
    },
    input: {
      width: "100%",
      padding: "0.6rem",
      borderRadius: "8px",
      border: "1px solid #ff66b2",
      backgroundColor: "rgba(255,255,255,0.1)",
      color: "#fff",
      outline: "none",
      fontSize: "0.95rem",
      transition: "0.3s",
    },
    button: {
      width: "100%",
      padding: "0.8rem",
      marginTop: "0.5rem",
      background: "linear-gradient(90deg, #ff66b2, #b30059)",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "1rem",
      transition: "0.3s",
    },
    buttonHover: {
      background: "linear-gradient(90deg, #ff3399, #99004d)",
    },
    linkText: {
      marginTop: "1rem",
      color: "#ff99cc",
      fontSize: "0.9rem",
    },
    link: {
      color: "#ff66b2",
      textDecoration: "none",
      fontWeight: "600",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>✨ Buat Akun Baru</h2>

        <form onSubmit={handleRegister}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Nama Lengkap</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama Anda"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
              style={styles.input}
            />
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) =>
              (e.target.style.background =
                "linear-gradient(90deg, #ff3399, #99004d)")
            }
            onMouseOut={(e) =>
              (e.target.style.background =
                "linear-gradient(90deg, #ff66b2, #b30059)")
            }
          >
            Daftar Sekarang
          </button>

          <p style={styles.linkText}>
            Sudah punya akun?{" "}
            <Link to="/login" style={styles.link}>
              Login di sini
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
