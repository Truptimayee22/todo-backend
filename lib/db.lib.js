const { sequelize } = require("../models");

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: true });
        console.log("PostgreSQL Connected");
    } catch (error) {
        console.error("Database Connection Error:", error.message);
    }
};

module.exports = connectDB;