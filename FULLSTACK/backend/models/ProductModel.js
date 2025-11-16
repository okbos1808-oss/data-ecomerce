import { Sequelize } from "sequelize";
import db from "../config/database.js";

const { DataTypes } = Sequelize;

const Product = db.define(
  "product", // ✅ ubah ke singular sesuai nama tabel di MySQL
  {
    name: DataTypes.STRING,
    image: DataTypes.STRING,
    url: DataTypes.STRING,
  },
  {
    freezeTableName: true, // biar gak diubah otomatis ke "products"
  }
);

export default Product;

(async () => {
  await db.sync();
})();
