require("dotenv").config();

const ENV = process.env

if (!ENV) throw new Error("Environment variables not found. Please check your .env file."); 

const config = {
    port: ENV.PORT || 5000,
    NODE_ENV: ENV.NODE_ENV || "development",
    db: {
        host: ENV.DB_HOST || "localhost",
        port: ENV.DB_PORT || 5432,
        username: ENV.DB_USERNAME || "postgres",
        password: ENV.DB_PASSWORD || "password",
        database: ENV.DB_NAME || "todo_db",
    },
    jwtSecret: ENV.JWT_SECRET || "your_jwt_secret",
    jwtExpiresIn: ENV.JWT_EXPIRES_IN || "5min",
}

module.exports = config;