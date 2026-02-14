import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Post = sequelize.define("Post", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  mountain: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  hikingDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  creator: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  creatorName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  creatorPicture: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  tags: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  selectedFile: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  likes: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
});

export default Post;
