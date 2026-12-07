const express = require("express");
const router = express.Router();

const submissionController = require("../controllers/submissionController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Students submit assignments
router.post(
  "/",
  authenticate,
  authorize("student"),
  submissionController.submitAssignment
);

// Students view their own submissions
router.get(
  "/my-submissions",
  authenticate,
  authorize("student"),
  submissionController.getStudentSubmissions
);

// Teachers and Admins view submissions for an assignment
router.get(
  "/assignment/:assignmentId",
  authenticate,
  authorize("teacher", "admin"),
  submissionController.getAssignmentSubmissions
);

// Teachers and Admins grade submissions
router.patch(
  "/:id/grade",
  authenticate,
  authorize("teacher", "admin"),
  submissionController.gradeSubmission
);

module.exports = router;