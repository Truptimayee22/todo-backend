require("dotenv").config();

const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const User = require("./models/User");
const todoRoutes = require("./routes/todoRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const cookieParser = require("cookie-parser");
const Todo = require("./models/Todo");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors ({origin: "http://localhost:3000", credentials: true,}));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/todos", todoRoutes);

sequelize 
  .authenticate()
  .then(async () => {
    console.log("PostgreSQL Connected");

    await sequelize.sync({ alter: true });

    console.log("Tables Synced");
  })
  .catch((error) => {
    console.error("Database Connection Error:", error.message);
  });

app.get("/", (req, res) => {
  res.send("Todo Backend Running");
});

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});



User.hasMany(Todo, {
  foreignKey: "userId",
});

Todo.belongsTo(User, {
  foreignKey: "userId",
});