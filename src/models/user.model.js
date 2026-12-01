import { DataTypes } from "sequelize";

import sequelize from "../config/database.js";

// Tabellen: t_User
export const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false, // REQUIRED!
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "t_Users",
    timestamps: false, // Fjerner createdAt og UpdatedAt
  },
);
