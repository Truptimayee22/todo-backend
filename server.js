require("dotenv").config();

const app = require("./app");
const connectDB = require("./lib/db.lib");
const router = require("./routes");

// Connect to the database
connectDB();

// Set up routes
router(app);

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});