import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();

  // 🔹 Preview gambar saat file dipilih
  useEffect(() => {
    if (!file) return setPreview("");
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  // 🔹 Saat user memilih gambar
  const loadImage = (e) => {
    const image = e.target.files[0];
    if (!image) return;

    if (image.type.startsWith("image/")) {
      setFile(image);
    } else {
      alert("❌ File harus berupa gambar (jpg, png, jpeg)!");
      e.target.value = null;
    }
  };

  // 🔹 Hapus gambar yang dipilih
  const clearImage = () => {
    setFile(null);
    setPreview("");
  };

  // 🔹 Simpan produk ke backend
  const saveProduct = async (e) => {
    e.preventDefault();

    if (!name.trim()) return alert("⚠️ Nama produk tidak boleh kosong!");
    if (!file) return alert("⚠️ Silakan pilih gambar!");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("file", file);

    try {
      await axios.post("http://localhost:5000/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Produk berhasil ditambahkan!");
      navigate("/products");
    } catch (err) {
      console.error("❌ Error:", err);
      alert(
        err.response?.data?.msg || "Terjadi kesalahan saat menambahkan produk."
      );
    }
  };

  return (
    <div className="columns is-centered mt-6">
      <div className="column is-half">
        <h1 className="title has-text-centered">Tambah Produk</h1>

        <form onSubmit={saveProduct}>
          {/* Input Nama Produk */}
          <div className="field">
            <label className="label">Nama Produk</label>
            <div className="control">
              <input
                type="text"
                className="input"
                placeholder="Masukkan nama produk..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Upload Gambar */}
          <div className="field">
            <label className="label">Upload Gambar</label>
            <div className="control">
              <input
                type="file"
                className="input"
                accept="image/*"
                onChange={loadImage}
                required
              />
            </div>
          </div>

          {/* Preview Gambar */}
          {preview && (
            <div className="field mt-4 has-text-centered">
              <label className="label">Preview Gambar</label>
              <figure
                className="image is-128x128 is-inline-block"
                style={{ borderRadius: "10px", overflow: "hidden" }}
              >
                <img
                  src={preview}
                  alt="Preview"
                  style={{
                    objectFit: "cover",
                    width: "128px",
                    height: "128px",
                  }}
                />
              </figure>
              <br />
              <button
                type="button"
                className="button is-warning is-small mt-2"
                onClick={clearImage}
              >
                Hapus Gambar
              </button>
            </div>
          )}

          {/* Tombol Submit */}
          <div className="field mt-5">
            <div className="control">
              <button type="submit" className="button is-primary is-fullwidth">
                Simpan Produk
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
