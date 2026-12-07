require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Import Middleware
const loggerMiddleware = require("./middleware/loggerMiddleware");
const errorHandlerMiddleware = require("./middleware/errorHandlingMiddleware");

// Import Routes
const userRoute = require("./routes/userRoute");
const assignmentRoute = require("./routes/assignmentRoute");
const submissionRoute = require("./routes/submissionRoute");

const app = express();
const PORT = process.env.PORT || 5000;

// Global Application Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Handles form-encoded data
app.use(loggerMiddleware);

// Base Health Check Route
app.get("/", (req, res) => {
  res.json({ message: "School Management System API is running" });
});

// Mount API Route Endpoints
app.use("/api/users", userRoute);
app.use("/api/assignments", assignmentRoute);
app.use("/api/submissions", submissionRoute);
app.use(errorHandlerMiddleware);

app.listen(PORT, () => {
  console.log("Server is running");
});