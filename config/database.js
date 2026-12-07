const knex = require("knex");

const database = knex({
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  }
});

database.raw("SELECT 1")
  .then(() => {
    console.log("MySQL connected successfully");
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });

module.exports = database;