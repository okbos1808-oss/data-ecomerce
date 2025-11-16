import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  // 🔹 Ambil semua produk
  const getProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/products");
      setProducts(response.data);
    } catch (error) {
      console.error("❌ Gagal memuat produk:", error);
    }
  };

  // 🔍 Cari produk berdasarkan nama
  const searchProduct = async () => {
    if (!keyword.trim()) {
      getProducts(); // kalau kosong, tampilkan semua
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:5000/api/products/search?keyword=${keyword}`
      );
      setProducts(response.data);
    } catch (error) {
      console.error("❌ Gagal mencari produk:", error);
    }
  };

  // 🔙 Kembali ke daftar semua produk
  const handleBack = () => {
    setKeyword("");
    getProducts();
  };

  // 🗑️ Hapus produk
  const deleteProduct = async (id) => {
    if (window.confirm("Yakin mau hapus produk ini?")) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        getProducts();
      } catch (error) {
        console.error("❌ Gagal menghapus produk:", error);
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="level">
        <div className="level-left">
          <h2 className="title is-3">📦 Daftar Produk</h2>
        </div>

        <div className="level-right">
          {/* 🔍 Form pencarian */}
          <div className="field has-addons">
            <div className="control">
              <input
                type="text"
                className="input"
                placeholder="Cari produk..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="control">
              <button onClick={searchProduct} className="button is-info">
                🔍 Cari
              </button>
            </div>
            {/* 🔙 Tombol kembali muncul hanya saat ada keyword */}
            {keyword && (
              <div className="control">
                <button onClick={handleBack} className="button is-light">
                  🔙 Kembali
                </button>
              </div>
            )}
          </div>

          {/* ➕ Tombol tambah */}
          <Link to="/add" className="button is-primary ml-3">
            ➕ Tambah Produk
          </Link>
        </div>
      </div>

      {/* 🔹 Daftar produk */}
      {products.length === 0 ? (
        <p className="has-text-centered has-text-grey mt-5">
          Tidak ada produk ditemukan.
        </p>
      ) : (
        <div className="columns is-multiline">
          {products.map((product) => (
            <div
              key={product.id}
              className="column is-one-quarter-desktop is-half-tablet"
            >
              <div className="card has-text-centered">
                <div className="card-image">
                  <figure className="image is-square">
                    <img
                      src={product.url}
                      alt={product.name}
                      style={{
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </figure>
                </div>

                <div className="card-content">
                  <h3 className="title is-5">{product.name}</h3>
                </div>

                <footer className="card-footer">
                  <Link
                    to={`/edit/${product.id}`}
                    className="card-footer-item has-text-warning"
                  >
                    ✏️ Edit
                  </Link>
                  <a
                    href="#!"
                    onClick={() => deleteProduct(product.id)}
                    className="card-footer-item has-text-danger"
                  >
                    🗑️ Hapus
                  </a>
                </footer>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
