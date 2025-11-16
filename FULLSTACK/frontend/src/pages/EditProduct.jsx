import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  // 🔹 Load data produk
  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/products/${id}`);
        setName(response.data.name);
        setPreview(response.data.url); // preview gambar lama
      } catch (error) {
        console.error(error);
        alert("Produk tidak ditemukan");
        navigate("/products");
      }
    };
    getProduct();
  }, [id, navigate]);

  // 🔹 Preview gambar baru
  useEffect(() => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  // 🔹 Load gambar baru dari input
  const loadImage = (e) => {
    const image = e.target.files[0];
    if (image && image.type.startsWith("image/")) setFile(image);
    else {
      alert("❌ File harus berupa gambar!");
      e.target.value = null;
    }
  };

  // 🔹 Hapus preview gambar
  const clearImage = () => {
    setFile(null);
    setPreview("");
  };

  // 🔹 Update produk
  const updateProduct = async (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Nama produk tidak boleh kosong!");

    const formData = new FormData();
    formData.append("name", name);
    if (file) formData.append("file", file);

    try {
      await axios.patch(`http://localhost:5000/api/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Produk berhasil diperbarui!");
      navigate("/products"); // redirect ke ProductList
    } catch (error) {
      console.error(error);
      alert("❌ Gagal memperbarui produk!");
    }
  };

  return (
    <div className="columns is-centered mt-5">
      <div className="column is-half">
        <form onSubmit={updateProduct}>
          {/* Nama produk */}
          <div className="field">
            <label className="label">Nama Produk</label>
            <div className="control">
              <input
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama produk..."
                required
              />
            </div>
          </div>

          {/* Upload gambar */}
          <div className="field">
            <label className="label">Upload Gambar</label>
            <div className="control">
              <input type="file" className="input" accept="image/*" onChange={loadImage} />
            </div>
          </div>

          {/* Preview gambar */}
          {preview && (
            <div className="field mt-4">
              <label className="label">Preview Gambar</label>
              <figure className="image is-128x128">
                <img
                  src={preview}
                  alt="Preview"
                  style={{ borderRadius: "10px", objectFit: "cover", width: "100%" }}
                />
              </figure>
              <button type="button" className="button is-warning mt-2" onClick={clearImage}>
                Hapus Gambar
              </button>
            </div>
          )}

          {/* Tombol submit */}
          <div className="field mt-5">
            <div className="control">
              <button type="submit" className="button is-primary is-fullwidth">
                Update Produk
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
