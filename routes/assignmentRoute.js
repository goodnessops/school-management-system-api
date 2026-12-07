const express = require("express");
const router = express.Router();

const assignmentController = require("../controllers/assignmentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Teachers and Admins create assignments
router.post(
  "/",
  authenticate,
  authorize("teacher", "admin"),
  assignmentController.createAssignment
);

// Teachers and Admins update assignments
router.put(
  "/:id",
  authenticate,
  authorize("teacher", "admin"),
  assignmentController.updateAssignment
);

// Teachers and Admins delete assignments
router.delete(
  "/:id",
  authenticate,
  authorize("teacher", "admin"),
  assignmentController.deleteAssignment
);

// Teachers, Students, and Admins view assignments
router.get(
  "/",
  authenticate,
  authorize("teacher", "student", "admin"),
  assignmentController.getAssignments
);

module.exports = router;