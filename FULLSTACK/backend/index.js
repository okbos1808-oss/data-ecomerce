// Import modul utama
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import fileUpload from "express-fileupload"; // ✅ Tambahkan ini
import db from "./config/database.js";
import User from "./models/UserModel.js";
import Product from "./models/ProductModel.js";
import ProductRoute from "./routes/ProductRoute.js";
import AuthRoute from "./routes/AuthRoute.js";

// Inisialisasi express
const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000" })); // React jalan di port 3000
app.use(express.json());
app.use(bodyParser.json());
app.use(fileUpload()); // ✅ Tambahkan ini (supaya bisa upload file)
app.use(express.static("public")); // untuk akses gambar kalau pakai upload

// 🔹 Tes koneksi database
try {
  await db.authenticate();
  console.log("✅ Database connected...");
  await db.sync(); // buat tabel otomatis kalau belum ada
  console.log("✅ Database synced...");
} catch (error) {
  console.error("❌ Database connection failed:", error);
}

// 🔹 Route dasar untuk tes
app.get("/", (req, res) => {
  res.send("🚀 Server berjalan dengan baik!");
});

// 🔹 Route produk — ambil semua produk
app.get("/products", async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 Route auth (login, register)
app.use("/api", AuthRoute);
app.use("/api", ProductRoute);

// Jalankan server
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
