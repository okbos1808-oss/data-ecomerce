import Product from "../models/ProductModel.js";
import path from "path";
import fs from "fs";
import { Op } from "sequelize"; // ✅ untuk pencarian LIKE

// 🔹 Get All Products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 🔹 Get Product By ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({ where: { id: req.params.id } });
    if (!product) return res.status(404).json({ msg: "Produk tidak ditemukan" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 🔹 Save Product
export const saveProduct = async (req, res) => {
  if (!req.files || !req.files.file)
    return res.status(400).json({ msg: "Tidak ada file yang diupload" });

  const name = req.body.name?.trim();
  const file = req.files.file;
  const fileSize = file.data.length;
  const ext = path.extname(file.name).toLowerCase();
  const fileName = file.md5 + ext;
  const allowedType = [".png", ".jpg", ".jpeg"];

  if (!allowedType.includes(ext))
    return res.status(422).json({ msg: "Format gambar tidak valid" });
  if (fileSize > 5000000)
    return res.status(422).json({ msg: "Ukuran gambar maksimal 5MB" });

  const filePath = `./public/images/${fileName}`;
  const url = `${req.protocol}://${req.get("host")}/images/${fileName}`;

  file.mv(filePath, async (err) => {
    if (err) return res.status(500).json({ msg: err.message });

    try {
      await Product.create({ name, image: fileName, url });
      res.status(201).json({ msg: "✅ Produk berhasil ditambahkan" });
    } catch (error) {
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath); // hapus file kalau gagal
      res.status(500).json({ msg: error.message });
    }
  });
};

// 🔹 Update Product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ where: { id: req.params.id } });
    if (!product) return res.status(404).json({ msg: "Produk tidak ditemukan" });

    let fileName = product.image;

    // Jika ada file baru
    if (req.files && req.files.file) {
      const file = req.files.file;
      const fileSize = file.data.length;
      const ext = path.extname(file.name).toLowerCase();
      const allowedType = [".png", ".jpg", ".jpeg"];

      if (!allowedType.includes(ext))
        return res.status(422).json({ msg: "Format gambar tidak valid" });
      if (fileSize > 5000000)
        return res.status(422).json({ msg: "Ukuran gambar maksimal 5MB" });

      fileName = file.md5 + ext;
      const oldImagePath = `./public/images/${product.image}`;

      // hapus gambar lama jika ada
      if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);

      file.mv(`./public/images/${fileName}`, (err) => {
        if (err) return res.status(500).json({ msg: err.message });
      });
    }

    const name = req.body.name?.trim() || product.name;
    const url = `${req.protocol}://${req.get("host")}/images/${fileName}`;

    await Product.update({ name, image: fileName, url }, { where: { id: req.params.id } });
    res.status(200).json({ msg: "✅ Produk berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 🔹 Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ where: { id: req.params.id } });
    if (!product) return res.status(404).json({ msg: "Produk tidak ditemukan" });

    const filePath = `./public/images/${product.image}`;
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await Product.destroy({ where: { id: req.params.id } });
    res.status(200).json({ msg: "✅ Produk berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 🔍 🔹 Search Product (baru)
export const searchProducts = async (req, res) => {
  const keyword = req.query.keyword || "";
  try {
    const products = await Product.findAll({
      where: {
        name: {
          [Op.like]: `%${keyword}%`
        }
      }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
