const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Public Auth Routes
router.post("/login", userController.login);
router.post("/admin", userController.createAdmin);

// Admin Routes (Teachers CRUD)
router.post("/teachers", authenticate, authorize("admin"), userController.createTeacher);
router.get("/teachers", authenticate, authorize("admin"), userController.getTeachers);
router.delete("/teachers/:id", authenticate, authorize("admin"), userController.deleteTeacher);

// Teacher Routes (Students CRUD)
router.post("/students", authenticate, authorize("teacher"), userController.createStudent);
router.get("/students", authenticate, authorize("teacher"), userController.getStudents);
router.delete("/students/:id", authenticate, authorize("teacher"), userController.deleteStudent);

// Student Route (Self Edit)
router.put("/profile", authenticate, authorize("student"), userController.updateSelf);

module.exports = router;